import {useState} from 'react'

// Let's assume we got some data form field  from backend
const formField = {
    name : {
        type : "text",
        label : "What Is Your Name ",
        placeholder : 'John Doe'
    },
    email : {
        type : "email",
        label : "What Is Your Email",
        placeholder : 'john@example.com'
    },
    phone : {
        type : "tel",
        label : "What Is Your Phone Number ",
        placeholder : '+88001343...'
    },
    password : {
        type : "password",
        label : "What Is Your Password ",
        placeholder : '****'
    },
    color : {
        type : "color",
        label : "What Id Your Color",
        placeholder : 'red'
    },
    gender:{
        type:"text",
        label: "what is yur gender",
        placeholder:""
    }
} 

const mapObjectToArray = (obj)=>{
  return Object.keys(obj).map( key => ({name : key , ...obj[key]}) );
}



// // Transform the object as our need
// const transformObject = (obj) => {
//     return Object.keys(obj).reduce((acc,cur) =>{
//         acc[cur] = {
//             ...obj[cur],
//             value : ''
//         }
//         return acc;
//     },{})
// }

const TransformObject = (obj) =>{
    return Object.keys(obj).reduce((acc,cur) =>{
        acc[cur] = {
            ...obj[cur],
            value : ''
        }
        return acc;
    },{})
}



// console.log('after traverse' ,traverseObject(formField));


const DynamicForm = () =>{
    const [formState, setFormState] = useState(TransformObject(formField));
    const formData = mapObjectToArray(formState);

    const handleSubmit = (event)=>{
        event.preventDefault();
        const values = Object.keys(formState).reduce((acc,cur) => {
            acc[cur] = formState[cur].value;
            return acc;
        },{});
        console.log(values);
    }
  
    const handleChange = (event) =>{
        setFormState(
            {
                ...formState,
                [event.target.name] : {
                    ...formState[event.target.name],
                    value:event.target.value
                }

            }
        )
    }
    return(
            <form className="flex flex-col" onSubmit={handleSubmit}>
                {
                    formData.map((item ,index) =>
                        (
                          <div key={index} className="ml-10 mt-10" >
                              <label>{item.label}</label>
                              <input
                               className=" border border-black" 
                               type={item.type}
                               placeholder={item.placeholder}
                               name={item.name}
                               value={item.value}  
                               onChange={handleChange}
                               required
                              />
                          </div>  
                        )
                    )
                    
                }
                <div>
                    <button type="submit" className="bg-gray-400 h-10 w-20 ml-10">submit</button>
                </div>
            </form>
        
    )
}

export default DynamicForm;