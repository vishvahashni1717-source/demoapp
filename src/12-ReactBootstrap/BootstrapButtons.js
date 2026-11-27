import React from "react";
import {Button} from 'react-bootstrap';
export default function BootstrapButttons(){
    return(
        <div className="App">
            <Button Variant="primary" ClassName="mr-2">Primary</Button>
            <Button variant="secondary" className="mr-2">Secondary</Button>
            <Button variant="success" className="mr-2">Success</Button>
            <Button variant="warning" className="mr-2">Warning</Button>
            <Button variant="danger" className="mr-2">Danger</Button>
            <Button variant="info" className="mr-2">info</Button>
            <Button variant="light" className="mr-2">light</Button>
            <Button variant="dark" className="mr-2">dark</Button>
            <Button variant="link" className="mr-2">link</Button>
        </div>
    );
}