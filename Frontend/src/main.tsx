import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import { ClerkProvider } from '@clerk/react'

import './index.css'
import './i18n.ts'

import App from './App.tsx'

const VITE_CLERK_PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLIC_KEY

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <ClerkProvider publishableKey={VITE_CLERK_PUBLISHABLE_KEY}>
            <BrowserRouter>
                <App/>
            </BrowserRouter>
        </ClerkProvider>
    </StrictMode>,
)
