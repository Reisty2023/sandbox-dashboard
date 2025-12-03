// import React from 'react'
// import { useDrop, useDrag } from 'react-dnd';

// const Notes = ({note, binItem}) => {

// const [{ isDragging }, drag] = useDrag(() => ({
//   type: "notes",
//   item: { name: note },
//   end: (item, monitor) => {
//     const dropResult = monitor.getDropResult();
//     if (item && dropResult) {
 
//       const  tempList = binItem || [];

//       tempList.push(item?.name);
      
//       // Save the updated list to localStorage
//       localStorage.setItem("binItem", JSON.stringify(tempList));
      
//       // Optional: Reload the page to reflect changes (not always recommended)
//       // window.location.reload();
//     }
//   },
//   collect: (monitor) => ({
//     isDragging: !!monitor.isDragging(),
//   }),
// }), []); // Note: Added `note` and `binItem` to the dependency array


//   return (
//     <div ref={drag} style={{color:'#fff', padding:'10px'}}>{note}</div>
//   )
// }

// export default Notes


// import React, { useEffect, useState } from 'react';

// import { Box, Typography } from '@mui/material';
// import { useDrop, useDrag } from 'react-dnd';
// import Notes from './Notes';

// const LayoutDesign = () => {
//   const [notes, setNotes] = useState([]);
//   const [binItem, setBinItem ] = useState([])

//   useEffect(()=>{
//     const initialNotes = ["notes 1", "notes 2", "notes 3", "notes 4"];
    
//     localStorage.setItem("noteList", JSON.stringify(initialNotes))

//     let array = localStorage.getItem("noteList");
//     setNotes(JSON.parse(array))
//   },[])

//   const [{canDrop, isOver}, drop] = useDrop(()=>({
//     accept:"notes",
//     drop: () =>({name:"the bin"}),
//     collect:(monitor) => ({
//       isOver : !!monitor.isOver(),
//       canDrop : !!monitor.canDrop()
//     })
//   }),[])


// useEffect(()=>{
//   let array = localStorage.getItem("binItem");

//   if(array) {
//     setBinItem(JSON.parse(array))
//   }
// },[])

//     const generateUniqueId = () => {
//     return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
//   };
//   return (

// <>
//     <div>
// {
//   notes?.map(item=>(

//     <Notes
//     // key={new Date().getTime() + Math.floor(Math.random() * 1000)}

//     note={item}
//     binItem ={binItem}
//     />
//   ))
// }

// <Box sx={{border:'1px solid  #fff', color:'#fff', height:'500px'}} ref={drop}>
//   <p >Bin</p>
//   {
//     binItem.map((item, i) => (
//       <p style={{color:'#fff'}} key={i}>{item}</p>
//     ))
//   }
// </Box>

//     </div>
// </>

//   )
// }

// export default LayoutDesign