import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Network, Plus, Camera, X, Trash2 } from 'lucide-react';
import { Tree, TreeNode as OrgTreeNode } from 'react-organizational-chart';
import type { FamilyTreeNode as DataTreeNode } from '../types/models';
import { getFamilyTree, updateFamilyTree } from '../services/treeService';

export function FamilyTree() {
  const [treeData, setTreeData] = useState<DataTreeNode | null>(null);
  const [selectedNode, setSelectedNode] = useState<DataTreeNode | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getFamilyTree()
      .then(data => {
        setTreeData(data);
        setError(null);
      })
      .catch(err => {
        console.error(err);
        setError("שגיאה בטעינת עץ המשפחה.");
      })
      .finally(() => setIsLoading(false));
  }, []);

  const saveTreeToDb = async (newTree: DataTreeNode) => {
    try {
      await updateFamilyTree(newTree);
    } catch (err) {
      console.error(err);
      alert("שגיאה בשמירת העץ.");
    }
  };


  // --- Modal State ---
  const [editName, setEditName] = useState('');
  const [editRelation, setEditRelation] = useState('');
  const [editImage, setEditImage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Deep clone and modify tree helper
  const updateTree = (root: DataTreeNode, targetId: string, modifier: (node: DataTreeNode) => void): DataTreeNode => {
    const clone = JSON.parse(JSON.stringify(root));
    
    const traverse = (node: DataTreeNode) => {
      if (node.id === targetId) {
        modifier(node);
        return true;
      }
      if (node.children) {
        for (const child of node.children) {
          if (traverse(child)) return true;
        }
      }
      return false;
    };
    
    traverse(clone);
    return clone;
  };

  // Find parent of a node
  const findParent = (root: DataTreeNode, targetId: string, parent: DataTreeNode | null = null): DataTreeNode | null => {
    if (root.id === targetId) return parent;
    if (root.children) {
      for (const child of root.children) {
        const found = findParent(child, targetId, root);
        if (found) return found;
      }
    }
    return null;
  };

  const handleNodeClick = (node: DataTreeNode) => {
    setSelectedNode(node);
    setEditName(node.name);
    setEditRelation(node.relationship);
    setEditImage(node.imageUrl || '');
  };

  const closeModal = () => setSelectedNode(null);

  const saveChanges = () => {
    if (!selectedNode || !treeData) return;
    const newTree = updateTree(treeData, selectedNode.id, (node) => {
      node.name = editName;
      node.relationship = editRelation;
      node.imageUrl = editImage;
    });
    setTreeData(newTree);
    saveTreeToDb(newTree);
    closeModal();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setEditImage(url);
    }
  };

  const addChild = () => {
    if (!selectedNode || !treeData) return;
    const newTree = updateTree(treeData, selectedNode.id, (node) => {
      if (!node.children) node.children = [];
      node.children.push({
        id: `node_${Date.now()}`,
        name: 'שם חדש',
        relationship: 'בן/בת'
      });
    });
    setTreeData(newTree);
    saveTreeToDb(newTree);
    closeModal();
  };

  const addParent = () => {
    if (!selectedNode || !treeData) return;
    
    if (selectedNode.id === treeData.id) {
      const newRoot: DataTreeNode = {
        id: `node_${Date.now()}`,
        name: 'הורה חדש',
        relationship: 'אבא/אמא',
        children: [treeData]
      };
      setTreeData(newRoot);
      saveTreeToDb(newRoot);
      closeModal();
      return;
    }

    const parentNode = findParent(treeData, selectedNode.id);
    if (parentNode) {
      const newTree = updateTree(treeData, parentNode.id, (pNode) => {
        const childIndex = pNode.children!.findIndex(c => c.id === selectedNode.id);
        const oldChild = pNode.children![childIndex];
        
        pNode.children![childIndex] = {
          id: `node_${Date.now()}`,
          name: 'הורה חדש',
          relationship: 'אבא/אמא',
          children: [oldChild]
        };
      });
      setTreeData(newTree);
      saveTreeToDb(newTree);
    }
    closeModal();
  };

  const deleteNode = () => {
    if (!selectedNode || !treeData) return;
    if (selectedNode.id === treeData.id) {
      alert("לא ניתן למחוק את השורש של העץ. אפשר רק לערוך אותו.");
      return;
    }

    const parentNode = findParent(treeData, selectedNode.id);
    if (parentNode) {
      const newTree = updateTree(treeData, parentNode.id, (pNode) => {
        pNode.children = pNode.children!.filter(c => c.id !== selectedNode.id);
      });
      setTreeData(newTree);
      saveTreeToDb(newTree);
    }
    closeModal();
  };

  // Render tree recursively
  const renderTree = (node: DataTreeNode) => {
    const NodeUI = (
      <div 
        className="inline-flex flex-col items-center cursor-pointer transition-transform hover:scale-105 mx-2"
        onClick={() => handleNodeClick(node)}
      >
        <div className={`w-20 h-20 md:w-24 md:h-24 rounded-full shadow-lg flex items-center justify-center border-4 border-white ${node.imageUrl ? 'bg-cover bg-center' : 'bg-[var(--color-gold)]'}`} 
             style={node.imageUrl ? { backgroundImage: `url(${node.imageUrl})` } : {}}>
          {!node.imageUrl && <span className="text-white font-rubik font-bold text-3xl">{node.name.charAt(0)}</span>}
        </div>
        <div className="mt-3 bg-white px-4 py-2 rounded-xl shadow-md border border-[var(--color-gold)]/30 min-w-[100px]">
          <div className="font-rubik font-bold text-[var(--color-espresso)] text-lg">{node.name}</div>
          <div className="font-assistant text-[var(--color-mid-brown)] text-sm">{node.relationship}</div>
        </div>
      </div>
    );

    if (node === treeData) {
      return (
        <Tree 
          lineWidth={'2px'} 
          lineColor={'#C4A882'} 
          lineBorderRadius={'10px'} 
          label={NodeUI}
        >
          {node.children?.map(child => renderNodeChild(child))}
        </Tree>
      );
    }
    return NodeUI; // Fallback
  };

  const renderNodeChild = (node: DataTreeNode) => {
    const NodeUI = (
      <div 
        className="inline-flex flex-col items-center cursor-pointer transition-transform hover:scale-105 mx-2 my-2"
        onClick={() => handleNodeClick(node)}
      >
        <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full shadow-lg flex items-center justify-center border-4 border-white ${node.imageUrl ? 'bg-cover bg-center' : 'bg-[#8B6F47]'}`} 
             style={node.imageUrl ? { backgroundImage: `url(${node.imageUrl})` } : {}}>
          {!node.imageUrl && <span className="text-white font-rubik font-bold text-2xl">{node.name.charAt(0)}</span>}
        </div>
        <div className="mt-2 bg-white px-3 py-1.5 rounded-xl shadow-md border border-[var(--color-gold)]/20 min-w-[90px]">
          <div className="font-rubik font-bold text-[var(--color-espresso)] text-base">{node.name}</div>
          <div className="font-assistant text-[var(--color-soft-espresso)] text-xs">{node.relationship}</div>
        </div>
      </div>
    );

    return (
      <OrgTreeNode key={node.id} label={NodeUI}>
        {node.children?.map(child => renderNodeChild(child))}
      </OrgTreeNode>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[var(--color-cream)] py-8 md:py-12 px-4 sm:px-6 flex items-center justify-center">
        <div className="text-[var(--color-espresso)] font-rubik text-2xl animate-pulse">טוען עץ משפחה...</div>
      </div>
    );
  }

  if (error || !treeData) {
    return (
      <div className="min-h-screen bg-[var(--color-cream)] py-8 md:py-12 px-4 sm:px-6 flex items-center justify-center">
        <div className="text-red-500 font-rubik text-xl">{error || 'לא נמצאו נתונים.'}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-cream)] py-8 md:py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <Network className="w-12 h-12 text-[var(--color-mid-brown)]" />
          <h1 className="text-4xl font-rubik font-bold text-[var(--color-espresso)]">בונה עץ המשפחה</h1>
          <p className="text-lg font-assistant text-[var(--color-soft-espresso)] max-w-2xl">
            לחצו על כל אחד כדי לערוך את שמו, להעלות תמונה או להוסיף קרובי משפחה.
          </p>
        </div>

        {/* Tree Container */}
        <div className="bg-[#Fdfbf7] p-8 md:p-12 rounded-3xl shadow-xl border border-[var(--color-gold)]/30 overflow-x-auto min-h-[500px] flex items-center justify-center" dir="ltr">
          {renderTree(treeData)}
        </div>
        
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {selectedNode && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" dir="rtl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl w-full max-w-md border-2 border-[var(--color-gold)]"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-rubik font-bold text-[var(--color-espresso)]">עריכת בן משפחה</h2>
                <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-5 font-assistant">
                
                {/* Image Upload */}
                <div className="flex flex-col items-center">
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className={`w-28 h-28 rounded-full border-4 border-[var(--color-gold)] flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all hover:bg-gray-50 ${editImage ? 'bg-cover bg-center' : 'bg-gray-100'}`}
                    style={editImage ? { backgroundImage: `url(${editImage})` } : {}}
                  >
                    {!editImage && (
                      <>
                        <Camera className="w-8 h-8 text-[var(--color-mid-brown)] mb-1" />
                        <span className="text-xs text-[var(--color-mid-brown)] font-bold">העלה תמונה</span>
                      </>
                    )}
                  </div>
                  <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
                </div>

                {/* Form Fields */}
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-bold text-[var(--color-espresso)] mb-1">שם מלא</label>
                    <input 
                      type="text" 
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)] text-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-[var(--color-espresso)] mb-1">קרבה משפחתית (אבא, נכד, וכו')</label>
                    <input 
                      type="text" 
                      value={editRelation}
                      onChange={(e) => setEditRelation(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)] text-lg"
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-100">
                  <button onClick={addParent} className="flex items-center justify-center gap-2 bg-[#F0E9D8] text-[var(--color-espresso)] px-4 py-2.5 rounded-xl font-bold hover:bg-[#E4D9C1] transition-colors">
                    <Plus className="w-5 h-5" />
                    הוסף הורה מעל
                  </button>
                  <button onClick={addChild} className="flex items-center justify-center gap-2 bg-[#F0E9D8] text-[var(--color-espresso)] px-4 py-2.5 rounded-xl font-bold hover:bg-[#E4D9C1] transition-colors">
                    <Plus className="w-5 h-5" />
                    הוסף ילד מתחת
                  </button>
                </div>

                {/* Save / Delete */}
                <div className="flex items-center justify-between pt-4 mt-2">
                  <button onClick={deleteNode} className="flex items-center gap-2 text-red-500 hover:text-red-700 font-bold px-2">
                    <Trash2 className="w-5 h-5" />
                    מחק דמות
                  </button>
                  <button onClick={saveChanges} className="bg-[var(--color-espresso)] text-[var(--color-gold)] font-rubik font-bold text-lg px-8 py-2.5 rounded-xl hover:bg-[var(--color-soft-espresso)] transition-colors shadow-md">
                    שמור שינויים
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
