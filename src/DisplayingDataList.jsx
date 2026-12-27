const products=[
    {title:"Cauliflower",isFruit:false,id:1},
    {title:"Apple",isFruit:true,id:2},
    {title:"cabbage",isFruit:false,id:3}
];
 function displayProducts(product){
    const li=(<li key={product.id} style={{color:product.isFruit?'magenta':'darkgoldenrod'}}>
        {product.title}
        </li>); return(li);
        
}
export default function MyApp(){
    const listitems= products.map(product=>{displayProducts(product)});
    return(
        <ul>{listitems}</ul>
    );
}