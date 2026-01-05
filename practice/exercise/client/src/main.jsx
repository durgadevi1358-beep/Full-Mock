import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Page from './Page.jsx';
import { Provider } from 'react-redux';
import store from './practice/storess.js';
  const items = [
  {
    title: "JavaScript Basics",
    content: "Learn variables, functions, and loops in JavaScript."
  },
  {
    title: "React.js Overview",
    content: "Understand components, state, and props in React."
  },
  {
    title: "Node.js",
    content: "Basics of server-side development with Node.js."
  },
  {
    title: "Full-Stack Development",
    content: "Build full-stack apps with React and Node.js."
  },
];

createRoot(document.getElementById('root')).render(
 
 
<>
 <Provider store={store}>
<Page/>
</Provider>
</>
 
 
)
