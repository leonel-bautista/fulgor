import { useState, useEffect } from "react"

import { ProfileCardsList } from "../ProfileCardsList/ProfileCardsList.jsx"

export const TeamDisplay = () => {
  const [team, setTeam] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch("/data/nosotros.json")
      .then(res => {
        if (!res.ok) throw new Error("Hubo un problema al cargar los perfiles.");
        return res.json();
      })
      .then(data => {
        setTeam(data);
      })
      .catch(err => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      })
  }, [])

  return (
    <ProfileCardsList
      list={team}
      loading={loading}
      error={error}
    />
  )
}