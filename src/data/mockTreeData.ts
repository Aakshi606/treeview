import type { TreeNode } from "../redux/tree/tree.types";

export const initialTreeData: TreeNode[] = [
  {
    id: "1",
    name: "Root",
    children: [],
    isExpanded: false,
  },
];

export const fetchChildren = (parentId: string): Promise<TreeNode[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: `${parentId}-1`,
          name: "Child Node 1",
          children: [],        // ✅ REQUIRED
          isExpanded: false,
        },
        {
          id: `${parentId}-2`,
          name: "Child Node 2",
          children: [],        // ✅ REQUIRED
          isExpanded: false,
        },
      ]);
    }, 1000);
  });
};
