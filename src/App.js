import React, { Component } from 'react';
import $ from 'jquery';
import { Badge, ListGroup, ListGroupItem } from 'reactstrap';
import { faCheck, faTimes } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './styles.css';

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      tasksByDay: [
        [
          {"id": 1, "title": "Plan the week", "note": "Block time for studio work and studying."},
          {"id": 2, "title": "Prep lunches", "note": "Pack enough for the first few workdays."},
          {"id": 3, "title": "Check deadlines", "note": "Check the course portal and personal calendar."}
        ],
        [
          {"id": 1, "title": "Review project drawings", "note": "Start with the latest issued set."},
          {"id": 2, "title": "Organize meeting notes", "note": "Pull action items into the project tracker."},
          {"id": 3, "title": "Study React components", "note": "Compare function and class components."}
        ],
        [
          {"id": 1, "title": "Check drawing revisions", "note": "Verify the latest issue date before comparing sheets."},
          {"id": 2, "title": "Reply to coordination emails", "note": "Summarize what changed and who owns the next step."},
          {"id": 3, "title": "Practice JSX", "note": "Render a heading and a JSX list."}
        ],
        [
          {"id": 1, "title": "Review consultant comments", "note": "Group comments by discipline."},
          {"id": 2, "title": "Update task tracker", "note": "Add an owner and due date to each open task."},
          {"id": 3, "title": "Practice class state", "note": "Use setState to update a displayed value."}
        ],
        [
          {"id": 1, "title": "Prepare drawing markups", "note": "Check each note points to the right detail."},
          {"id": 2, "title": "Review upcoming deadlines", "note": "Review the next seven days."},
          {"id": 3, "title": "Finish discussion post", "note": "Read the prompt and verify each question is answered."}
        ],
        [
          {"id": 1, "title": "Back up project files", "note": "Save a dated copy of the current drawing set."},
          {"id": 2, "title": "Review weekly progress", "note": "Check off closed items and carry forward open items."},
          {"id": 3, "title": "Test homework examples", "note": "Try the list on a narrow browser window."}
        ],
        [
          {"id": 1, "title": "Study for the ARE", "note": "Review one contract topic and do a practice question."},
          {"id": 2, "title": "Build the shopping cart", "note": "Use a class parent to hold product quantities."},
          {"id": 3, "title": "Review the assignment rubric", "note": "Verify each submission link matches its portal item."}
        ]
      ].map((items) => items.map((item) => ({ ...item, done: false })))
    };
  }

  addTodo = (day, title, note) => {
    this.setState(({ tasksByDay }) => ({
      tasksByDay: tasksByDay.map((items, index) => {
        if (index !== day) return items;
        const id = items.reduce((highest, item) => Math.max(highest, item.id), 0) + 1;
        return [...items, { id, title, note, done: false }];
      })
    }));
  };

  toggleTodo = (day, id) => {
    this.setState(({ tasksByDay }) => ({
      tasksByDay: tasksByDay.map((items, index) => index === day
        ? items.map((item) => item.id === id ? { ...item, done: !item.done } : item)
        : items)
    }));
  };

  render() {
    const today = new Date().getDay();

    return (
      <main className="container py-4 todo">
        <h1>Todo List v3</h1>
        <p>Today is <Badge color="primary">{days[today]}</Badge></p>
        <Todos key={today} items={this.state.tasksByDay[today]}
          onToggle={(id) => this.toggleTodo(today, id)} />
        <AddTodo key={'form-' + today} onAdd={(title, note) => this.addTodo(today, title, note)} />
      </main>
    );
  }
}

function Todos({ items, onToggle }) {
  const noteBox = React.useRef(null);
  const noteText = React.useRef(null);

  const showNote = (note) => {
    $(noteText.current).text(note || "No note for this task.");
    $(noteBox.current).show();
  };

  const closeNote = () => {
    $(noteBox.current).hide();
    $(noteText.current).empty();
  };

  return (
    <ListGroup>
      {items.map((item) => (
        <ListGroupItem key={item.id} className="d-flex align-items-center gap-2">
          <button type="button" className="btn btn-link text-start text-body flex-grow-1"
            style={{ textDecoration: item.done ? 'line-through' : 'none' }}
            onClick={() => showNote(item.note)}>
            {item.title}
          </button>
          <button type="button" className="btn btn-outline-primary"
            aria-label={item.done ? 'Mark incomplete: ' + item.title : 'Mark complete: ' + item.title}
            onClick={() => onToggle(item.id)}>
            <FontAwesomeIcon icon={item.done ? faTimes : faCheck} />
          </button>
        </ListGroupItem>
      ))}
      <div ref={noteBox} className="list-group-item todo-note">
        <div className="d-flex justify-content-between align-items-center gap-3">
          <span ref={noteText} aria-live="polite" />
          <button type="button" className="btn btn-sm btn-outline-secondary"
            onClick={closeNote}>Dismiss</button>
        </div>
      </div>
    </ListGroup>
  );
}

function AddTodo({ onAdd }) {
  const [title, setTitle] = React.useState('');
  const [note, setNote] = React.useState('');
  const titleInput = React.useRef(null);

  function submit(event) {
    event.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim(), note.trim());
    setTitle('');
    setNote('');
    titleInput.current.focus();
  }

  return (
    <form className="border rounded p-3 mt-3" onSubmit={submit}>
      <h2 className="h5">Add a task</h2>
      <label className="form-label" htmlFor="addTodoItem">Task</label>
      <input className="form-control mb-2" id="addTodoItem" name="addTodoItem"
        ref={titleInput} value={title} onChange={(event) => setTitle(event.target.value)} required />
      <label className="form-label" htmlFor="addTodoNote">Note</label>
      <input className="form-control mb-3" id="addTodoNote" name="addTodoNote"
        value={note} onChange={(event) => setNote(event.target.value)} />
      <button type="submit" className="btn btn-primary">Add task</button>
    </form>
  );
}
