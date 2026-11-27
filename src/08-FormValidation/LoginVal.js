import React, { useState } from "react";
import './style.css';
function LoginVal() {
    const [errorMessages, setErrorMessages] = useState({});
    const [isSunmitted, setIsSubimtted] = useState(false);

    const database = [
        { username: 'viveka', password: 'vivie123' },
        { username: 'Arjun', password: 'AAA' },
        { username: 'Abi', password: 'Stayinchararcter' }

    ];
    const errors = {
        uname: 'onvalid username',
        pass: 'invalid password',
    };
    const handleSubmit = (event) => {
        event.preventDefault();
        const { uname, pass } = event.target;
        const userData = database.find((user) => user.username === uname.value);
        if (userData) {
            if (userData.password !== pass.value) {
                setErrorMessages({ nmae: 'pass', message: errors.pass })
            }
            else {
                setIsSubimtted(true);
            }
        }
        else {
            setErrorMessages({ name: 'uname', message: errors, uname });

        }
    };

    const renderErrorMessage = (name) =>
        name === errorMessages.name && <div className="error">{errorMessages.message}</div>;
    const renderform = (
        <div className="form">
            <form onSubmit={handleSubmit}>
                <div className="input-container">
                    <label>username</label>
                    <input type="text" name="uname" required />
                    {renderErrorMessage('uname')}
                </div>
                <div className="input-container">
                    <label>password</label>
                    <input type="password" name="pass" required />
                    {renderErrorMessage('pass')}
                </div>
                <div className="button-container">
                    <input type="submit" />
                </div>
            </form>
        </div>
    );
    return (
        <div className="app">
            <div className="login-form">
                <div className="title">sign in</div>
                {isSunmitted ? <div>user is suceesfully fucked off</div> : renderform}
            </div>
        </div>
    );
}
export default LoginVal;


