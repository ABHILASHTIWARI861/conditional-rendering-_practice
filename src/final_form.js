import React from 'react';
import Form from './form';

const is_register = true;

function App(){
    return (
        <Form
        auth={is_register}
         /> 
    )
}



export default App;