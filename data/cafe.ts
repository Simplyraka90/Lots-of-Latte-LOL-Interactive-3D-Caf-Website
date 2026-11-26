export const cafe={name:'Lots of Latte — LOL',address:'First Floor, Shop No. B1-107, DLF MyPad, Vijaipur Colony, Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010, India',rating:'5.0',reviews:22,range:'₹200–400',closing:'12 AM',directions:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Lots of Latte LOL, DLF MyPad, Vibhuti Khand, Lucknow')};
export type Item={id:string;name:string;category:string;image:string;description:string;confirmed:boolean;price:number|null;available:boolean};
export const initial:Item[]=[
{id:'cold-coffee',name:'Signature Cold Coffee',category:'Cold Coffee',image:'cold',description:'A refreshing coffee moment, highlighted in the supplied café reviews.',confirmed:true,price:null,available:true},
{id:'chai',name:'Chai',category:'Chai & Tea',image:'chai',description:'A comforting cup of chai, highlighted by café guests.',confirmed:true,price:null,available:true},
{id:'latte',name:'Cappuccino',category:'Hot Coffee',image:'latte',description:'A creamy espresso concept with delicate foam.',confirmed:false,price:null,available:true},
{id:'sandwich',name:'Grilled Sandwich',category:'Bites',image:'sandwich',description:'A toasted sandwich and golden fries concept.',confirmed:false,price:null,available:true},
{id:'brownie',name:'Chocolate Brownie',category:'Desserts',image:'dessert',description:'A rich chocolate dessert concept.',confirmed:false,price:null,available:true}];
export const stages=['Arrival','Reveal','Expand','Pour','Reassemble','Experience'];
export const headings=['Life happens. Coffee helps.','Beautiful ingredients.','Layers of happiness.','From the first pour.','Made for your moment.','Stay a little longer.'];
export const descriptions=['A little escape in Gomti Nagar, Lucknow.','Discover the elements behind an illustrative iced coffee.','Explore milk, espresso, foam and ice in real 3D.','Watch the coffee come together, one layer at a time.','Every ingredient finds its place again.','Good coffee, fresh food and beautiful moments.'];
