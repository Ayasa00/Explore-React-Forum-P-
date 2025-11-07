import React from 'react';
import useInputField from '../hooks/useInputField';

const Homeform = () => {
    const [name, nameOnChange] = useInputField('');
    const [email, emailOnChange] = useInputField('');

    const [password,PasswordOnChange]=useInputField('');

    const handleSubmit = e =>{
        e.preventDefault();
        console.log('submit', name, email, password)
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input defaultValue={name} type="text" onChange={nameOnChange} />
                <br />

                <input type="email" onChange={emailOnChange} name="" id="" />
                <br />

                <input type="password" name="" onChange={PasswordOnChange} />
                <br/>

                <input type="submit" value="Submit" />

            </form>
        </div>
    );
};

export default Homeform;