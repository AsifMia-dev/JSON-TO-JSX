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
    }
} 

const mapObjectToArray = (obj) =>{
  return Object.keys(obj).map( key => ({name : key , ...obj[key]}) );
}



const DynamicForm = () =>{
    const formData = mapObjectToArray(formField);
    return(
            <form className="flex flex-col">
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