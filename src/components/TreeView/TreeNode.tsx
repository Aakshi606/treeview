import { Draggable, Droppable } from "@hello-pangea/dnd";
import { useDispatch } from "react-redux";
import type { TreeNode } from "../../redux/tree/tree.types";
import {
  toggleExpand,
  startLoading,
  setChildren,
  addChild,
} from "../../redux/tree/treeSlice";
import { fetchChildren } from "../../data/mockTreeData";
import "./tree.css";

interface Props {
  node: TreeNode;
  index: number;
}

export default function TreeNodeItem({ node, index }: Props) {
  const dispatch = useDispatch();

  const onToggleExpand = async () => {
    if (!node.isExpanded && node.children.length === 0) {
      dispatch(startLoading(node.id));
      const children = await fetchChildren(node.id);
      dispatch(setChildren({ id: node.id, children }));
    } else {
      dispatch(toggleExpand(node.id));
    }
  };

  return (
    <Draggable draggableId={node.id} index={index}>
      {(provided) => (
        <div className="tree-node" ref={provided.innerRef} {...provided.draggableProps}>
          <div className="node-row" {...provided.dragHandleProps}>
            <span onClick={onToggleExpand}>
              {node.isExpanded ? "▼" : "▶"}
            </span>

            <span>{node.name}</span>

            <button onClick={() => dispatch(addChild(node.id))}>＋</button>
          </div>

          {node.isLoading && <div className="loading">Loading...</div>}

          {node.isExpanded && (
            <Droppable droppableId={node.id} type="TREE">
              {(provided) => (
                <div ref={provided.innerRef} {...provided.droppableProps}>
                  {node.children.map((child, i) => (
                    <TreeNodeItem key={child.id} node={child} index={i} />
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          )}
        </div>
      )}
    </Draggable>
  );
}
