let content;
if(isLoggedIn){
    content=<Adminform/>;
}else{
    content=<Loginform/>;
}
function Context(){
    return(
        <div>{content}</div>
    );
}
function Content(){
    return(
        <div>if(isLoggedIN)?(<Adminform/>)?(<Loginform/>)</div>
    );
}
function Contextofcontext(){
    return(<div>{isLoggedIN && <Adminform/>}</div>);
}
