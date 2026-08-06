'use client'

import { useEffect, useState } from 'react'

export default function Users() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    async function loadUsers() {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users'
      )

      const data = await response.json()

      setUsers(data)
    }

    loadUsers()
  }, [])

  return (
    <div>
      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  )
}