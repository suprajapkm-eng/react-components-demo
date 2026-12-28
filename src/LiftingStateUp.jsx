
import {useState} from 'react';
export default function MyApp(){
const[count,setcount]=useState(0);
function handlebuttonclick(){
          setcount(count +1);
}
return(
<>
<div>This is a button</div>
<MyButton count={count} onclick={handlebuttonclick}/>
<MyButton count={count} onclick={handlebuttonclick}/>
</>
);
}
function MyButton({count, onclick}){
return(
<div>
<button onClick={onclick}>clicked {count} times</button>
</div>
);
}