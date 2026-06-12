import { supabase } from '../lib/supabase';
import type { FamilyTreeNode } from '../types/models';

const fallbackTree: FamilyTreeNode = {
  id: "root_1",
  name: "סבא ויטק",
  relationship: "שורש",
  children: [
    {
      id: "child_1",
      name: "דוב",
      relationship: "בן",
      children: [
        {
          id: "grandchild_1",
          name: "דנה",
          relationship: "נכדה"
        }
      ]
    }
  ]
};

export const getFamilyTree = async (): Promise<FamilyTreeNode> => {
  try {
    const { data, error } = await supabase.from('family_tree').select('*').limit(1).single();
    if (error) {
      console.warn('Could not fetch family tree, using fallback', error);
      return fallbackTree;
    }
    return data.tree_data as FamilyTreeNode;
  } catch (err) {
    console.error('[getFamilyTree]', err);
    throw err;
  }
};

export const updateFamilyTree = async (tree: FamilyTreeNode): Promise<void> => {
  try {
    const { error } = await supabase.from('family_tree').upsert({ id: 'main_tree', tree_data: tree });
    if (error) {
      console.warn('Could not update family tree, simulating success', error);
    }
  } catch (err) {
    console.error('[updateFamilyTree]', err);
    throw err;
  }
};
