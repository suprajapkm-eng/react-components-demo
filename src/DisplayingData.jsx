const user={
    name:"Kayadu Lohar",
    imageurl:"",
    imagesize:250,
};

export default function displaydata(){
    return(
        <>
        <h1>{user.name}</h1>
        <img src={user.imageurl} alt="Photo of'{user.name}'" style={{width:user.imagesize,height:user.imagesize}}/>
    </>
    );
};