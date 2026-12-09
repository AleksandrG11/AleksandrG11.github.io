(function(root){
"use strict";
function num(x,k,min=0,max=1e12){
 if(typeof x==="string" && !x.trim())throw Error(k);
 const v=Number(x);
 if(!Number.isFinite(v)||v<min||v>max)throw Error(k);
 return v;
}
function ai(x){
 const n=num(x.requests,"requests",0,1e9), i=num(x.input,"input",0,1e8), o=num(x.output,"output",0,1e8), cache=num(x.cache,"cache",0,100)/100;
 if(!Number.isInteger(n)||!Number.isInteger(i)||!Number.isInteger(o))throw Error("integer");
 const compute=(p)=>{const raw=n*i*(1-cache)/1e6*num(p.input,"input price",0,1e6),cached=n*i*cache/1e6*num(p.cached,"cached price",0,1e6),output=n*o/1e6*num(p.output,"output price",0,1e6);return {raw,cached,output,total:raw+cached+output}};
 return {a:compute(x.a),b:compute(x.b),tokens:n*(i+o),requests:n};
}
function seller(x){
 const p=num(x.price,"price",0.01,1e9), cost=num(x.cost,"cost"),comm=num(x.commission,"commission",0,100)/100,ads=num(x.ads,"ads",0,100)/100,tax=num(x.tax,"tax",0,100)/100;
 const shipping=num(x.shipping,"shipping"),pack=num(x.pack,"pack"),storage=num(x.storage,"storage"),returns=num(x.returns,"returns",0,100)/100,returnCost=num(x.returnCost,"return cost"),loss=num(x.loss,"loss",0,100)/100;
 const orders=num(x.orders,"orders",0,1e8),fixed=num(x.fixed,"fixed");
 if(!Number.isInteger(orders))throw Error("orders");
 const sales=orders*(1-returns),revenue=sales*p;
 const fees=revenue*(comm+ads+tax);
 const product=sales*cost+orders*returns*loss*cost;
 const logistics=orders*(shipping+pack+storage)+orders*returns*returnCost;
 const profit=revenue-fees-product-logistics-fixed;
 const perOrder=(1-returns)*p*(1-comm-ads-tax)-(1-returns)*cost-returns*loss*cost-shipping-pack-storage-returns*returnCost;
 const priceFactor=(1-returns)*(1-comm-ads-tax);
 const breakEvenPrice=priceFactor>0&&orders>0?((1-returns)*cost+returns*loss*cost+shipping+pack+storage+returns*returnCost+fixed/orders)/priceFactor:null;
 return {sales,revenue,fees,product,logistics,fixed,profit,perOrder,margin:revenue>0?profit/revenue*100:null,breakEvenPrice,breakEvenOrders:fixed===0&&perOrder>=0?0:perOrder>0?Math.ceil(fixed/perOrder):null};
}
const api={ai,seller};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.MediaCalc=api;
})(typeof globalThis==="undefined"?this:globalThis);
