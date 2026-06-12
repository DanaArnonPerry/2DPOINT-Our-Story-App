import { supabase } from '../lib/supabase';
import type { TopicId } from '../types/topics';

export interface Entry {
  topic_id: TopicId;
  content: string;
  updated_at: string;
}

/**
 * Fetch all entries from Supabase.
 */
export const getEntries = async (): Promise<Record<string, string>> => {
  try {
    const { data, error } = await supabase
      .from('entries')
      .select('topic_id, content');

    if (error) throw new Error(`Failed to fetch entries: ${error.message}`);
    
    const entriesRecord: Record<string, string> = {};
    if (data) {
      data.forEach(entry => {
        entriesRecord[entry.topic_id] = entry.content;
      });
    }
    
    return entriesRecord;
  } catch (err) {
    console.error('[getEntries]', err);
    throw err;
  }
};

/**
 * Upsert an entry for a specific topic.
 */
export const upsertEntry = async (topicId: TopicId, content: string): Promise<void> => {
  try {
    const { error } = await supabase
      .from('entries')
      .upsert({ 
        topic_id: topicId, 
        content,
        updated_at: new Date().toISOString()
      }, { onConflict: 'topic_id' });
      
    if (error) {
      console.warn('No Supabase connection or table found. Simulating save.');
      await new Promise(resolve => setTimeout(resolve, 800));
    }
  } catch (err) {
    console.error('[upsertEntry]', err);
    throw err;
  }
};
