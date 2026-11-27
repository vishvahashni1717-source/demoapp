// import React from "react";
// export default function Loginform(){
//     return(
//         <section>
//             <div className="card mb-3 container">
//                 <div className="row g-0 d-flex align-items-center">
//                     <div className="col-lg-4 d-none d-lg-flex">
//                         <img
//                             src="https://rukminim2.flixcart.com/fk-p-flap/380/410/image/8890c7ae880c5bb2.jpg?q=80"
//                             alt="jhdkfsgds"
//                             height="400px"
//                             width="400px"
//                             className="w-100 rounded-t-5  rounded-tr-lg-0 rounded-bl-lg-5"

//                         />
//                     </div>
//                     <div className="col-lg-8 f2">
//                         <div className="card-body py-5 px-md-5">
//                             <form>
//                                 <div className="form-outline mb-4 f1">
//                                     <input type="email" id="form2example1"className="form-control"/>
//                                     <label className="form-label"  htmlFor="form2example1">Username</label>
//                                 </div>

//                                  <div className="form-outline mb-4 f1">
//                                     <input type="password" id="form2example2"className="form-control"/>
//                                     <label className="form-label"  htmlFor="form2example2">password</label>
//                                 </div>

//                                 <div className="row mb-4">
//                                     <div className="col d-flex">
//                                         <div className="form-check">
//                                             <input
//                                                 className="form-check-input"
//                                                 type="checkbox"
//                                                 value=""
//                                                 id="form2example31"
//                                                 defaultChecked
//                                             />
//                                             <label className="form-check-label" htmlFor="form2example31">
//                                                 (' ')
//                                                 Rememer Me(' ')

//                                             </label>
//                                         </div>
//                                     </div>


//                                     <div className="col">
//                                         <a href="">Forgot password</a>
//                                     </div>
//                                 </div>

//                                 <button type="button" className=" btn btn-primary btn-block mb-4 f1">
//                                     sign In
//                                 </button>

//                             </form>
//                         </div>
//                     </div>
//                      </div>
//             </div>
//         </section>
//     );
// }
import { useState } from "react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [savedValues, setSavedValues] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    setSavedValues({ email, password });
  }

  return (
    <div className="container mt-4" style={{ maxWidth: "420px" }}>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            id="email"
            type="email"
            className="form-control"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>
         <div className="mb-3">
          <label htmlFor="email" className="form-label2">
            Email
          </label>
          <input
            id="email"
            type="email"
            className="form-control"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            id="password"
            type="password"
            className="form-control"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Display values
        </button>
      </form>

      {savedValues && (
        <div className="alert alert-info mt-3">
          <p>Email: {savedValues.email}</p>
          <p>Password: {savedValues.password}</p>
        </div>
      )}
    </div>
  );
}