import "./Myform.css";

import { useState } from "react";

const Myform = ({userName, userEmail}) => {

  // 3 - Gerenciamento de Dados
  const [name, setName] = useState(userName);
  const [email, setEmail] = useState(userEmail);

  const [bio, setBio] = useState("");

  const [role, setRole] = useState("");

  const handleName = (e) => {
    setName(e.target.value);
  };

  // 5 - Envio do Form
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(name, email, bio, role);

    // Validação
    // Envio

    // 7 - Limpar o form
    setName("");
    setEmail("");
    setBio("");
    setRole("");
  }

  console.log(name,email);

  return (
    <div>
        {/* 1 - Criação de Form */}
        {/* 5 - Envio de Formulário */}
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="name">Nome:</label>
                <input type="text" name="name" placeholder="Digite o seu nome" onChange={handleName}
                // 6 - Controlled Input
                value={name || ""}
                />
            </div>
            {/* 2 - Label envolverndo Input */}
            <label>
                <span>Email:</span>
                {/* 4 - Simplificando Manipulação */}
                <input type="text" name="email" placeholder="Digite seu Email" onChange={(e) => setEmail(e.target.value)} 
                 // 6 - Controlled Input
                value={email || ""}
                />
            </label>
            {/* 8 - TextArea */}
            <label>
              <span>Bio:</span>
              <textarea name="bio" placeholder="Descrição do usuário"  onChange={(e) => setBio(e.target.value)} value={bio}></textarea>
            </label>
            {/* 9 - Select */}
            <label>
              <span>Função no sistema</span>
              <select name="role" onChange={(e) => setRole(e.target.value)} value={role}>
                <option value="user">Usuário</option>
                <option value="editor">Editor</option>
                <option value="admin">Admin</option>
              </select>
            </label>
            <input type="submit" value="Enviar" />
        </form>
    </div>
  )
};

export default Myform