import React, { useState, useRef } from "react";
import Icon from "@mdi/react";
import { mdiMenu, mdiDelete, mdiPlus } from "@mdi/js";
import { ulid } from "ulid";
/**
 * TaskCard Component with modal
 * Props:
 * - task: {
 *     id: string,
 *     title: string,
 *     desc?: string,
 *     subTasks?: { id: string; title: string; isDone: boolean }[],
 *   }
 */
const TaskCard = ({
  task,
  selectedBoard,
  onToggleSubtask,
  onStatusChange,
  handleDeleteTask,
  onSaveTask,
  onDiscardTask,
}) => {
  const doneCount = task.subTasks
    ? task.subTasks.filter((st) => st.isDone).length
    : 0;
  const totalCount = task.subTasks ? task.subTasks.length : 0;

  // Unique modal ID per task
  const modalId = `modal-${task.id}`;

  const openModal = () => {
    const modal = document.getElementById(modalId);
    if (modal) modal.showModal();
  };

  // DELETE TASK
  // Unique IDs for dialogs
  const deleteModalId = `modal-delete-${task.id}`;
  const editModalId = `modal-edit-${task.id}`;

  const openDeleteModal = () => {
    document.getElementById(modalId).close();
    document.getElementById(deleteModalId).showModal();
  };

  const confirmDelete = () => {
    handleDeleteTask(task.id);
    document.getElementById(deleteModalId).close();
  };

  // EDIT TASk
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc] = useState(task.desc || "");
  const [editStatus, setEditStatus] = useState(task.statusID);
  const [editSubtasks, setEditSubtasks] = useState(task.subTasks || []);
  const [titleError, setTitleError] = useState(false);
  const titleRef = useRef();

  // When the edit modal opens, populate and focus
  const openEditModal = () => {
    document.getElementById(modalId).close();
    setEditTitle(task.title);
    setEditDesc(task.desc || "");
    setEditStatus(task.statusID);
    setEditSubtasks(task.subTasks.map((s) => ({ ...s })));
    setTitleError(false);
    document.getElementById(editModalId).showModal();
    setTimeout(() => titleRef.current?.focus(), 10);
  };

  const handleSave = () => {
    if (!editTitle.trim()) {
      setTitleError(true);
      return;
    }
    const updatedTask = {
      ...task,
      title: editTitle,
      desc: editDesc,
      statusID: editStatus,
      subTasks: editSubtasks,
    };
    onSaveTask(task.id, updatedTask);
    document.getElementById(editModalId).close();
  };

  const toggleSubtaskDone = (subId) => {
    setEditSubtasks((prev) =>
      prev.map((s) => (s.id === subId ? { ...s, isDone: !s.isDone } : s))
    );
  };

  const updateSubtaskTitle = (subId, title) => {
    setEditSubtasks((prev) =>
      prev.map((s) => (s.id === subId ? { ...s, title } : s))
    );
  };

  const addNewSubtask = () => {
    setEditSubtasks((prev) => [
      ...prev,
      { id: ulid(), title: "", isDone: false },
    ]);
  };

  const deleteSubtask = (subId) => {
    setEditSubtasks((prev) => prev.filter((s) => s.id !== subId));
  };

  return (
    <>
      <div
        className="px-4 py-6 bg-[#ffffff] dark:bg-[#2b2c36] dark:shadow-[#18191f] rounded-md shadow-lg cursor-pointer text-black hover:text-[#7571cd]"
        onClick={openModal}
      >
        <div className="font-semibold text-md mb-1 text-black dark:text-white">
          {task.title}
        </div>
        {totalCount > 0 && (
          <div className="text-xs font-semibold text-gray-500 dark:text-[#a3aec0]">
            {doneCount} of {totalCount} subtasks completed
          </div>
        )}
      </div>

      {/* Modal dialog */}
      <dialog id={modalId} className="modal">
        <div className="modal-box bg-white dark:bg-[#2b2c36]">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-lg text-black dark:text-white">
              {task.title}
            </h3>
            <div className="dropdown dropdown-end">
              {/* Trigger */}
              <label
                tabIndex={0}
                className="cursor-pointer  rounded-full btn border-0 shadow-none bg-transparent px-0"
              >
                <Icon
                  className="hover:bg-gray-100 dark:hover:bg-gray-600 rounded-full p-1 text-gray-500 dark:hover:text-white"
                  path={mdiMenu}
                  size={1.5}
                />
              </label>

              {/* Menu */}
              <div
                className="dropdown-content menu p-2 shadow bg-[#fcfcfc] rounded-box w-40
               dark:bg-[#25252d]"
              >
                <div>
                  <button
                    onClick={openEditModal}
                    className="btn bg-transparent text-black dark:text-gray-300 hover:bg-[#f2f6fd] 
                    dark:hover:bg-[#42414e] dark:hover:text-white
                    border-0 shadow-none w-full"
                  >
                    Edit Task
                  </button>
                </div>
                <div>
                  <button
                    onClick={openDeleteModal}
                    className="btn bg-transparent hover:bg-[#f2f6fd] border-0 shadow-none text-red-500
                    dark:hover:bg-[#42414e]  w-full"
                  >
                    Delete Task
                  </button>
                </div>
              </div>
            </div>

            {/* EDIT TASK MODAL */}
            <dialog id={editModalId} className="modal">
              <div className="modal-box bg-white dark:bg-[#2b2c36]">
                <h3 className="heading font-bold text-lg text-black dark:text-white">
                  Edit Task
                </h3>

                {/* Title */}
                <div className="my-4">
                  <label className="subheading text-xs font-bold text-[#818ea2] mb-2 block">
                    Title
                  </label>
                  <input
                    ref={titleRef}
                    type="text"
                    className="input w-full
                    dark:placeholder:text-gray-400 bg-white dark:bg-[#20212c] focus:border-gray-400 text-black dark:text-white focus:outline-0 focus:border-2"
                    value={editTitle}
                    placeholder="e.g. Web Design"
                    onChange={(e) => {
                      setEditTitle(e.target.value);
                      if (titleError && e.target.value.trim())
                        setTitleError(false);
                    }}
                  />
                  {titleError && (
                    <p className="text-red-500 text-xs mt-1">
                      title cannot be empty!!!
                    </p>
                  )}
                </div>

                {/* Description */}
                <div className="my-4">
                  <label className="subheading text-xs font-bold text-[#818ea2] mb-2 block">
                    Description
                  </label>
                  <input
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                    type="text"
                    className="input w-full
                    dark:placeholder:text-gray-400 bg-white dark:bg-[#20212c] focus:border-gray-400 text-black dark:text-white focus:outline-0 focus:border-2"
                    placeholder="e.g. It's always good to take a break."
                  />
                </div>

                {/* Subtasks */}
                <div className="mb-2 subheading text-xs font-bold text-[#818ea2]">
                  Subtasks
                </div>
                <div className="space-y-2 mb-4">
                  {editSubtasks.length > 0 && (
                    <div className="space-y-2 mb-4">
                      {editSubtasks.map((sub) => (
                        <div
                          key={sub.id}
                          className="flex items-center space-x-2"
                        >
                          <input
                            type="checkbox"
                            checked={sub.isDone}
                            onChange={() => toggleSubtaskDone(sub.id)}
                            className="
                            checkbox    
                            size-4            
                            border-black   
                            border-1
                            checked:border-0     
                            bg-white  
                            checked:bg-[#6460c7]
                            checked:text-white
                            rounded-sm          
                            accent-green-500      
                            mr-3"
                          />
                          <input
                            type="text"
                            value={sub.title}
                            onChange={(e) =>
                              updateSubtaskTitle(sub.id, e.target.value)
                            }
                            className="input input-bordered flex-1
                            dark:placeholder:text-gray-400 bg-white dark:bg-[#20212c] focus:border-gray-400 text-black dark:text-white focus:outline-0 focus:border-2"
                          />
                          <button
                            type="button"
                            onClick={() => deleteSubtask(sub.id)}
                            className="btn justify-end w-fit btn-square btn-ghost text-gray-400 hover:text-red-500 bg-transparent border-0 shadow-none"
                          >
                            <Icon path={mdiDelete} size={1} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div
                  onClick={addNewSubtask}
                  className="mt-2 mb-3 btn w-full rounded-md border-0 shadow-none hover:bg-[#efeff9] bg-[#e6e6f7] text-[#6460c7]"
                >
                  <Icon path={mdiPlus} size={0.6} className="left-1 relative" />
                  Add New Subtask
                </div>

                {/* Status */}
                <div className="mt-5 mb-3">
                  <label className="block text-xs font-bold text-[#818ea2] mb-2">
                    Current Status
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                    className="select w-full border-1 border-[#433eb1] text-sm cursor-pointer
                          dark:placeholder:text-gray-400 bg-white dark:bg-[#2b2c36] focus:border-gray-400 text-black dark:text-white focus:outline-0"
                  >
                    {selectedBoard.status.map((status) => (
                      <option key={status.id} value={status.id}>
                        {status.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Actions */}
                <div className="flex justify-between mt-5">
                  <button
                    onClick={handleSave}
                    className="btn shadow-none w-full rounded-md border-0 bg-[#6460c7] hover:bg-[#7976da] text-[#fff]"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
              <form method="dialog" className="modal-backdrop">
                <button />
              </form>
            </dialog>

            {/* DELETE TASK MODAL */}
            <dialog id={deleteModalId} className="modal">
              <div className="modal-box bg-white dark:bg-[#2b2c36]">
                <h3 className="font-semibold text-lg text-red-500">
                  Delete this Task?
                </h3>
                <div className="leading-relaxed text-[#8b97aa] text-sm mt-5 mb-7 dark:text-gray-200">
                  Are you sure you want to delete task "
                  <span className="font-bold text-md">{task.title}</span>"? This
                  action cannot be reversed!!!
                </div>
                <div className="flex justify-between">
                  <div
                    onClick={confirmDelete}
                    className="shadow-none btn w-[48%] rounded-md border-0 bg-red-500 hover:bg-red-400 text-[#fff]"
                  >
                    Yes, Delete!!!
                  </div>
                  <button
                    onClick={() => {
                      {
                        document.getElementById(deleteModalId).close();
                      }
                    }}
                    className="shadow-none btn w-[48%] rounded-md border-0 bg-[#d8d7f1] hover:bg-[#e1e0f8] text-[#6561c8]"
                  >
                    No, thanks.
                  </button>
                </div>
              </div>
              <form method="dialog" className="modal-backdrop">
                <button>close</button>
              </form>
            </dialog>
          </div>
          <div className="description text-[#97a1b2] font-normal text-sm mb-5">
            {task.desc}
          </div>
          {totalCount > 0 && (
            <div className="mb-4 text-xs font-semibold text-gray-500 dark:text-[#a3aec0]">
              Subtasks ({doneCount} of {totalCount}) completed
            </div>
          )}
          <div className="space-y-2">
            {task.subTasks?.map((sub) => (
              <div
                key={sub.id}
                onClick={() => onToggleSubtask(task.id, sub.id)}
                className="cursor-pointer flex items-center bg-[#f2f6fd] dark:bg-[#20212c] 
                text-black dark:text-gray-200 hover:bg-[#d8d7f1] dark:hover:bg-[#39395a] rounded-sm p-2"
              >
                <input
                  type="checkbox"
                  checked={sub.isDone}
                  readOnly
                  className="
                    checkbox    
                    size-4            
                    border-black   
                    border-1
                    checked:border-0     
                    bg-white  
                    checked:bg-[#6460c7]
                    checked:text-white
                    rounded-sm          
                    accent-green-500      
                    mr-2"
                />

                <span
                  className={`${
                    sub.isDone ? "line-through text-gray-500" : ""
                  } text-sm font-semibold`}
                >
                  {sub.title}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 mb-3">
            <label className="block text-xs font-semibold text-[#a3aec0] mb-2">
              Current Status
            </label>
            <select
              value={task.statusID}
              onChange={(e) => onStatusChange(task.id, e.target.value)}
              className="select w-full border-1 border-[#433eb1] text-sm cursor-pointer
              dark:placeholder:text-gray-400 bg-white dark:bg-[#2b2c36] focus:border-gray-400 text-black dark:text-white focus:outline-0"
            >
              {selectedBoard.status.length === 0 ? (
                <div>No COlumns to show</div>
              ) : (
                selectedBoard.status.map((status) => (
                  <option
                    key={status.id}
                    value={status.id}
                    className="cursor-pointer"
                  >
                    {status.title}
                  </option>
                ))
              )}
            </select>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button />
        </form>
      </dialog>
    </>
  );
};

export default TaskCard;
