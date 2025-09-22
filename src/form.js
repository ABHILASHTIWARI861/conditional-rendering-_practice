import React from 'react';
import Inputs from './input';
function form(props){
    return (
    <div className="form">
     <form action="">
        <Inputs type="text" placeholder="username" />
        <Inputs type="password" placeholder="password" />
        {props.auth &&
        (<Inputs type="pass_key" placeholder="Confirm password" />
        )}
        <button type="submit">{props.auth?"Register":"Login"}</button>
      </form>
    </div>
    )
}
export default form;