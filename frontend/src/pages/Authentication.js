import { redirect } from 'react-router-dom';
import AuthForm from '../components/AuthForm';

function AuthenticationPage() {
  return <AuthForm />;
}

export async function authAction({request}) {
  const data = await request.formData();
  const searchParams = new URL(request.url).searchParams;
  const mode = searchParams.get('mode') || 'login';

  debugger

  if(mode === "login" || mode === 'signup'){
    const requestData = {
      email: data.get('email'),
      password: data.get('password'),
    }

    const resp = await fetch(`http://localhost:8080/${mode}` ,{
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestData)
    })

    if(resp.status === 422 || resp.status === 401) {
      return resp;
    }

    if(!resp.ok) {
      // throw ()
    } else {
      return redirect("/");
    }
  }
   return redirect("/");
}

export default AuthenticationPage;