import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { TreeNode } from "./tree.types";
import { initialTreeData } from "../../data/mockTreeData";

interface TreeState {
  tree: TreeNode[];
}

const initialState: TreeState = {
  tree: initialTreeData,
};

const findNode = (nodes: TreeNode[], id: string): TreeNode | null => {
  for (const node of nodes) {
    if (node.id === id) return node;
    if (node.children.length) {
      const found = findNode(node.children, id);
      if (found) return found;
    }
  }
  return null;
};

const treeSlice = createSlice({
  name: "tree",
  initialState,
  reducers: {
    setTree(state, action: PayloadAction<TreeNode[]>) {
      state.tree = action.payload;
    },

    toggleExpand(state, action: PayloadAction<string>) {
      const node = findNode(state.tree, action.payload);
      if (!node) return;

      node.isExpanded = !node.isExpanded;
    },

    startLoading(state, action: PayloadAction<string>) {
      const node = findNode(state.tree, action.payload);
      if (!node) return;

      node.isLoading = true;
    },

    setChildren(
      state,
      action: PayloadAction<{ id: string; children: TreeNode[] }>
    ) {
      const node = findNode(state.tree, action.payload.id);
      if (!node) return;

      node.children = action.payload.children;
      node.isLoading = false;
      node.isExpanded = true;
    },

    addNode(
      state,
      action: PayloadAction<{ parentId: string; name: string }>
    ) {
      const parent = findNode(state.tree, action.payload.parentId);
      if (!parent) return;

      parent.children.push({
        id: crypto.randomUUID(),
        name: action.payload.name,
        children: [],
        isExpanded: false,
      });

      parent.isExpanded = true;
    },

    editNode(
      state,
      action: PayloadAction<{ id: string; name: string }>
    ) {
      const node = findNode(state.tree, action.payload.id);
      if (node) node.name = action.payload.name;
    },

    removeNode(state, action: PayloadAction<string>) {
      const remove = (nodes: TreeNode[]): boolean => {
        const index = nodes.findIndex(n => n.id === action.payload);
        if (index !== -1) {
          nodes.splice(index, 1);
          return true;
        }
        return nodes.some(n => remove(n.children));
      };
      remove(state.tree);
    },
    
addChild(state, action: PayloadAction<string>) {
  const node = findNode(state.tree, action.payload);
  if (!node) return;

  node.children.push({
    id: crypto.randomUUID(),
    name: "New Node",
    children: [],
    isExpanded: false,
  });

  node.isExpanded = true;
}
  },
});

export const {
  setTree,
  toggleExpand,
  startLoading,
  setChildren,
  addNode,
  editNode,
  removeNode,
  addChild
} = treeSlice.actions;

export default treeSlice.reducer;
