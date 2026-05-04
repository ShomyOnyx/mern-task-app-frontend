const TaskForm = ({createTask, name, handleInputChange, isEditing, updateTask}) => {
  return <form className="task-form" onSubmit={isEditing ? updateTask : createTask}>
    <input name="text" placeholder="Add a Task" name="name" value={name} onChange={handleInputChange} />
    <button type="submit">{isEditing ? "Edit" : "Add"}</button>
  </form>
};

export default TaskForm