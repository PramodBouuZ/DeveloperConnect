import { useState } from 'react';
import { supabase } from '../lib/supabase';

export default function Auth() {
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');

  const signUp = async () => {
    await supabase.auth.signUp({ email, password });
    alert('Check email');
  };

  const login = async () => {
    await supabase.auth.signInWithPassword({ email, password });
    alert('Logged in');
  };

  return (
    <div style={{padding:20}}>
      <h2>Login / Signup</h2>
      <input placeholder="email" onChange={e=>setEmail(e.target.value)} /><br/>
      <input placeholder="password" type="password" onChange={e=>setPassword(e.target.value)} /><br/>
      <button onClick={signUp}>Sign Up</button>
      <button onClick={login}>Login</button>
    </div>
  );
}
