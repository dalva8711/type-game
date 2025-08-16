"use client"
import React from 'react'
import { Button } from '../ui/button'
import Link from 'next/link'
import { LogoutLink } from '@kinde-oss/kinde-auth-nextjs/components'

export default function Navbar() {
    return (
        <nav className='container mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='flex flex-col sm:flex-row justify-between items-center py-4 gap-4'>
                <Button variant='ghost' asChild className="p-0">
                    <Link href='/home'>
                        <h1 className='text-2xl font-bold'>Typedle</h1>
                    </Link>
                </Button>
                <div className='flex flex-wrap items-center justify-center gap-2 sm:gap-4'>
                    <Button size="sm" className='hover:bg-gray-500' asChild>
                        <Link href='/daily'>Daily</Link>
                    </Button>
                    <Button size="sm" className='hover:bg-gray-500' asChild>
                        <Link href='/leaderboard'>Leaderboard</Link>
                    </Button>
                    <Button size="sm" className='hover:bg-gray-500' asChild>
                        <Link href='/profile'>Profile</Link>
                    </Button>
                    <Button size="sm" className='hover:bg-gray-500' asChild>
                        <LogoutLink>Logout</LogoutLink>
                    </Button>
                </div>
            </div>
        </nav>
    )
}