import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e)=>{
    e.preventDefault()
console.log("submitted");

const copyTask = [...task];

copyTask.push({title,details})
setTask(copyTask)

setTitle('')
setDetails('')

  }
  const deleteNote = (idx) => {
    const copyTask = [...task];

    copyTask.splice(idx, 1)

    setTask(copyTask)
  }
  return (
   
      <div className=' lg:flex  bg-black h-screen  text-white '>
        <form onSubmit={(e)=>{
          submitHandler(e)
        }} className=' p-7 flex flex-col  gap-5 lg:w-1/2 '>
              <h1
              className='text-3xl font-bold'
              >Add Notes
              </h1>
                
              <input
              value={title}
              onChange={(e)=>{
                setTitle(e.target.value)
              }}
              className='rounded border-2 border-white  h-12 px-5 py-1'
              type="text" name="" id=""  placeholder='Enter Notes Heading'
              />

              <textarea 
               value={details}
              onChange={(e)=>{
                setDetails(e.target.value)
              }}
               className='rounded border-2 border-white h-30 px-5 py-1' name="" id="" placeholder='Write Detail Here'></textarea>
                
              <button  className=' rounded border-2 border-white  h-12 bg-white text-black font-bold cursor-pointer active:scale-98'>
                Add Note
              </button>

        </form>
      

      <div className='  lg:border-l-2  text-white p-7 lg:w-1/2 ' >
   <h1 className='font-bold text-3xl '>
    Recent Notes
   </h1>

   <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto '>
    {task.map(function(elem,idx){
      return <div key={idx}  className='flex justify-between bg-white flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4'>

        <div>
                <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
                <p className='mt-2 leading-tight text-xs font-semibold text-gray-600'>{elem.details}</p>
              </div>
               <button onClick={() => {
                deleteNote(idx)
              }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white'>Delete</button>
      </div>
    })}

   </div>
      </div>
    </div>
  )
}

export default App
