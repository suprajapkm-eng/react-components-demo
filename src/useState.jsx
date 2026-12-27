import {useState} from 'react'; 
function MyButton(){
const[count,setcount]=useState(0);
function handleclick()
{
setcount(count +1);
}
return(<button onclick={handleclick}>Clicked {count} times</button>);
}

export default function MyApp(){
return(
<div>
<h1>button</h1><MyButton/><MyButton/>
</div>
);
}