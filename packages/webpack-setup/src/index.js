import _ from 'lodash';
// import './styles.css';
import printMe from './print.js';

// import Data from './data.xml';
// import Notes from './data.csv';
// import background from '../../client/public/static/images/backgrounds/bloggers-markdown.jpg';
function component(){
    const element = document.createElement('div');
    const btn = document.createElement('button');

    element.innerHTML = _.join(['Hello World','webpack'],' ');
    // element.classList.add('hello');
    btn.innerHTML ='Click me and check the console!';
    btn.onclick = printMe;
    element.appendChild(btn);
    return element;
}

document.body.appendChild(component());