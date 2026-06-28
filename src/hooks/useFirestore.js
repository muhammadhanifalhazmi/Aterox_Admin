import { useQuery } from '@tanstack/react-query'
import {
  doc,
  getDoc,
  collection,
  getDocs,
  query as fbQuery,
  where,
} from 'firebase/firestore'
import { db } from '../firebase/config'

function useDocument(collectionName, docId) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['document', collectionName, docId],
    queryFn: async () => {
      const docRef = doc(db, collectionName, docId)
      const docSnap = await getDoc(docRef)
      if (!docSnap.exists()) return null
      return { id: docSnap.id, ...docSnap.data() }
    },
    enabled: !!docId,
    staleTime: 30 * 1000,
  })

  return { data, loading: isLoading, error }
}

function useCollection(collectionName, queries = []) {
  const queryKey = ['collection', collectionName, ...queries]

  const { data, isLoading, error } = useQuery({
    queryKey,
    queryFn: async () => {
      const collectionRef = collection(db, collectionName)
      const constraints = queries.map(
        (q) => where(q.field, q.operator, q.value)
      )
      const q = constraints.length > 0
        ? fbQuery(collectionRef, ...constraints)
        : collectionRef
      const snapshot = await getDocs(q)
      return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
    },
    staleTime: 30 * 1000,
  })

  return { data: data || [], loading: isLoading, error }
}

export { useDocument, useCollection }
