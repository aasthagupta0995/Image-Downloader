import React from 'react'
import 'animate.css'
import { Delete, Download, Trash2, Upload } from 'lucide-react'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useStore } from './zustand/useStore'

function App() {
  const FIVE_MB = 5 * 1024 * 1024;
  const {images,setImages ,deleteImage}= useStore();
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && file.size > FIVE_MB) {
      toast.error(`File "${file.name}" is too large. Please select a file smaller than 5MB.`);
      return;
    }

    if (file && file.type.startsWith('image/')) {
      toast.success(`File "${file.name}" selected!`);
    } else {
      toast.error(`File is giving some error on selection , Please select image file`);
    }
    console.log(file)
    
   const fileReader = new FileReader();
   fileReader.readAsDataURL(file);
   fileReader.onload = () => {
    console.log(fileReader.result,"binary result ");
    setImages({
      id:Date.now(), // unique id 
      name:file.name,
      size:file.size,
      data:fileReader.result,
      createdAt:new Date().toISOString()
    });
    toast.success(`File "${file.name}" uploaded successfully!`);
   }
  }
  const handleDownload = (item) => {
    const a = document.createElement("a");
    a.href = item.data;
    a.download = item.name;
    a.click();
    a.remove();
  }

  const handleDelete = (id) => {
    deleteImage(id);
  }
  return (
    <div className="animate__animated animate__fadeIn">
      <div className=' min-h-screen lg:px-0 px-8'>
        <div className="lg:w-9/12 mx-auto py-10 space-y-8">
          <h1 className="text-4xl font-bold text-center">Welcome to Image Storage</h1>

        </div>
        <button className=' w-full hover:scale-110 cursor-pointer transition-transform duration-300 hover:shadow-lg  lg:w-8/12 mx-auto flex flex-col items-center py-10 gap-4 p-16 bg-[linear-gradient(314deg,_#fbc2eb,_#a6c1ee,_hsl(319.1,_63.00610718885018%,_45.44720878936703%))] rounded-xl'>
          <Upload className='w-16 h-16 text-white ' />
          <h1 className='text-lg font-medium'>Click me to add images </h1>
          <input type="file" onChange={handleFileChange} className='absolute top-0 left-0 opacity-0 cursor-pointer w-full h-full rounded-xl' />
        </button>
        <div className='grid lg:grid-cols-4 gap-8 p-5'>
          {images.map((item) => (
            <div key={item.id} className=" p-5 border-b border-gray-200 py-4">
              <img src={item.data} alt={item.name} className="w-full h-[150px] object-cover rounded-t-xl" />
              <h2 className="text-lg font-semibold">{item.name}</h2>
              <p className="text-sm text-gray-500">{item.size} bytes</p>
              <p className="text-sm text-gray-500">{item.createdAt}</p>
              <div className='mt-3 flex gap-2'>
              <button onClick={() => handleDownload(item)} className="w-8 hover:bg-cyan-600 hover:scale-110 transition-transform duration-300 h-8 bg-green-400 rounded flex items-center justify-center text-white">
                <Download className='w-4 h-4' />
              </button>
                     <button onClick={() => handleDelete(item.id)} className="w-8 hover:bg-cyan-600 hover:scale-110 transition-transform duration-300 h-8 bg-red-400 rounded flex items-center justify-center text-white">
                <Trash2 className='w-4 h-4' />
              </button>
              </div>
          </div>
        ))}
        </div>

      </div>
      <ToastContainer />
    </div>
  )
}

export default App