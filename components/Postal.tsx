'use client'
import {useEffect} from 'react'
export default function Postal(){
  useEffect(()=>{
    const script=document.createElement('script')
    script.src='/navidad.js'
    document.body.appendChild(script)
    return ()=>{script.remove()}
  },[])
  return null
}
