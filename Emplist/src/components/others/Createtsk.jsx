import React, { useState } from 'react'

// understand the 2 way binding
const Createtsk = () => {

  const[tasktitle,setTasktitle] = useState('')
  const[description,setdescription] = useState('')
  const[date,setdate] = useState('')
  const[category,setcategory] = useState('')
  const[assigen,setassigen] = useState('')
  const[task,setTask] = useState({});


  const submithandler = (e) =>{
    e.preventDefault();
    console.log("Task Submitted");
    const update = {tasktitle,description,date,category,active:false,newTask:true,failed:false, complete:false}
    setTask(update) 
    // console.log(task);
    const dataa = JSON.parse(localStorage.getItem('employees'))
    // console.log(task);
    
    dataa.forEach((element)=>{
      if(assigen == element.firstName){

        element.tasks = element.tasks.filter(
        (t) => Object.keys(t).length !== 0
      );
        element.tasks.push(update) // yeah per direct update Isliye kiya hai kyu react localstorage se update first time main nhi hota hai
        // console.log(element.tasks)
        element.taskCount.newTask++; 
      }
        
    })
    localStorage.setItem('employees',JSON.stringify(dataa))
    // console.log(JSON.parse(dataa));
    // console.log(task);
    setTasktitle('');
    setassigen('');
    setcategory('');
    setdate('')
    setdescription('')
  }

  return (
    <div>
       <div className='bps'>
        <form onSubmit={(e)=>{submithandler(e)}}
         className='afm'>
          <div className="aob">
              <div className='afff'>
                <h3>Task Title</h3>
                <input value={tasktitle} 
                onChange={(e)=>{ setTasktitle(e.target.value)}}
                type="text" placeholder='Make UI' className='ipp' />
            </div>
            <div className="athd">
                <h3>Date</h3>
                <input value={date} 
                onChange={(e)=>{ setdate(e.target.value)}}
                type="date" className='ipp'/>
            </div>
            <div className="afth">
                <h3 >Assign to</h3>
                <input value={assigen} 
                onChange={(e)=>{ setassigen(e.target.value)}}
                type="text" placeholder='Employee name'className='ipp'/>
            </div>
           <div className="afif">
                <h3>Category</h3>
                <input value={category} 
                onChange={(e)=>{ setcategory(e.target.value)}} 
                type="text" placeholder='desgin, dev etc'className='ipp'/>
           </div>
          </div>
          <div className="aib">
             <div className="asc">
                <h3>Description</h3>
                <textarea value={description} 
                onChange={(e)=>{ setdescription(e.target.value)}}
                name="" id="" cols={50} rows={10} placeholder='Describe your task'></textarea>
           </div>
            <button className='abtn'>Create Task</button>
          </div>
        </form>
    </div>
    </div>
  )
}

export default Createtsk
