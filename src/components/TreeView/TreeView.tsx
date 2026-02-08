import { DragDropContext, Droppable, type DropResult } from "@hello-pangea/dnd";
import { useAppDispatch, useAppSelector } from "../../hooks";
import TreeNodeItem from "./TreeNode";
import { setTree } from "../../redux/tree/treeSlice";
import "./Tree.css";

export default function TreeView() {
  const tree = useAppSelector((s) => s.tree.tree);
  const dispatch = useAppDispatch();

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const updated = structuredClone(tree);

    const sourceParent = updated;
    const destParent = updated;

    const [moved] = sourceParent.splice(result.source.index, 1);
    destParent.splice(result.destination.index, 0, moved);

    dispatch(setTree(updated));
  };

  return (
    <div className="tree-wrapper">
      <h2 className="tree-title">Tree View</h2>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="root" type="TREE">
          {(provided) => (
            <div ref={provided.innerRef} {...provided.droppableProps}>
              {tree.map((node, index) => (
                <TreeNodeItem key={node.id} node={node} index={index} />
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}
