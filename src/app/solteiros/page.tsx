"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import Image from "next/image";

type Solteiro = {
  id: string;
  nome: string;
  idade: string;
  faculdade: string;
  curso: string;
  foto: string;
};

export default function SolteirosPage() {
  const [solteiros, setSolteiros] = useState<Solteiro[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const q = query(collection(db, "solteiros"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Solteiro));
      setSolteiros(data);
    };
    fetchData();
  }, []);

  return (
    <main className="min-h-screen bg-pink-900 text-white p-6">
      <h1 className="text-4xl font-bold mb-6 text-center">Solteiros Procurados</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {solteiros.map((s) => (
          <div key={s.id} className="bg-white text-black rounded-2xl shadow-lg p-4 text-center">
            <Image
              src={s.foto}
              alt={s.nome}
              width={128}
              height={128}
              className="w-32 h-32 object-cover rounded-full mx-auto mb-4"
            />
            <h3 className="text-xl font-bold">{s.nome}, {s.idade}</h3>
            <p>{s.faculdade}</p>
            <p>{s.curso}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
