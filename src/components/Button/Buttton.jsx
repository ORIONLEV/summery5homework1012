import { Component } from 'react';
import style from './Button.module.css';

class Button extends Component{
    render(){
        const{onOpen}= this.props
        return(
            <button onClick={()=>onOpen()} className={style.button} type="button">Open Modal</button>
        )
    }


}

export default Button