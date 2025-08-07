
import { useDispatch, useSelector } from 'react-redux'
import { login, logout } from '../reduxtoolkit/slices/userSlice';

const User = () => {

    const {name, isLoggedIn} = useSelector((state)=> state.user);
    const dispatch = useDispatch();

  return (
    <div>
      {isLoggedIn ? (<div>
        <p>Welcome coder {name}</p>
        <button onClick={()=>{dispatch(logout())}}>Logout</button>
        </div>)
        : (
            <button onClick={()=>{dispatch(login('Sanket'))}}>Login</button>
        )
      }
    </div>
  )
}

export default User
