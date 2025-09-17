"use client";

import { useState } from "react";
import { db, storage } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function Home() {
  const [loading, setLoading] = useState(false);

  const handleBeerpong = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    await addDoc(collection(db, "beerpong"), {
      nome: data.get("nome"),
      idade: data.get("idade"),
      faculdade: data.get("faculdade"),
      curso: data.get("curso"),
      createdAt: new Date(),
    });

    alert("Inscrição no Beerpong feita!");
    form.reset();
  };

  const handleSolteiros = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const data = new FormData(form);
    const file = data.get("foto") as File;

    let photoURL = "";
    if (file) {
      const storageRef = ref(storage, `solteiros/${Date.now()}-${file.name}`);
      await uploadBytes(storageRef, file);
      photoURL = await getDownloadURL(storageRef);
    }

    await addDoc(collection(db, "solteiros"), {
      nome: data.get("nome"),
      idade: data.get("idade"),
      faculdade: data.get("faculdade"),
      curso: data.get("curso"),
      foto: photoURL,
      createdAt: new Date(),
    });

    setLoading(false);
    alert("Inscrição em Solteiros Procurados feita!");
    form.reset();
  };

  return (
    <main className="min-h-screen bg-blue-900 text-white flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold mb-6">Atlética Tritão</h1>
      <h2 className="text-2xl mb-8">Cadastre-se na Festa!</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        {/* Form Beerpong */}
        <form
          onSubmit={handleBeerpong}
          className="bg-white text-black rounded-2xl shadow-lg p-6 space-y-4"
        >
          <h3 className="text-xl font-bold">Competição de Beerpong</h3>
          <input name="nome" placeholder="Nome" required className="w-full p-2 border rounded" />
          <input name="idade" type="number" placeholder="Idade" required className="w-full p-2 border rounded" />
          <input name="faculdade" placeholder="Faculdade" required className="w-full p-2 border rounded" />
          <input name="curso" placeholder="Curso" required className="w-full p-2 border rounded" />
          <button type="submit" className="bg-blue-700 text-white px-4 py-2 rounded">
            Inscrever-se
          </button>
        </form>

        {/* Form Solteiros */}
        <form
          onSubmit={handleSolteiros}
          className="bg-white text-black rounded-2xl shadow-lg p-6 space-y-4"
        >
          <h3 className="text-xl font-bold">Solteiros Procurados</h3>
          <input name="nome" placeholder="Nome" required className="w-full p-2 border rounded" />
          <input name="idade" type="number" placeholder="Idade" required className="w-full p-2 border rounded" />
          <input name="faculdade" placeholder="Faculdade" required className="w-full p-2 border rounded" />
          <input name="curso" placeholder="Curso" required className="w-full p-2 border rounded" />
          <input name="foto" type="file" accept="image/*" required className="w-full p-2 border rounded" />
          <button
            type="submit"
            className="bg-pink-600 text-white px-4 py-2 rounded disabled:opacity-50"
            disabled={loading}
          >
            {loading ? "Enviando..." : "Inscrever-se"}
          </button>
        </form>
      </div>

      <a href="/solteiros" className="mt-8 underline">Ver Solteiros Procurados</a>
    </main>
  );
}