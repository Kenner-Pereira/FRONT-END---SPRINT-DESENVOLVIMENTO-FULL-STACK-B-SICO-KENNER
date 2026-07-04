/*
  --------------------------------------------------------------------------------------
  Função para obter a lista existente do servidor via requisição GET
  --------------------------------------------------------------------------------------
*/
const getList = async () => {
  let url = 'http://127.0.0.1:5000/usuarios';
  fetch(url, {
    method: 'get',
  })
    .then((response) => response.json())
    .then((data) => {
      data.usuarios.forEach(item => insertList(item.nome, item.sexo, item.idade))
    })
    .catch((error) => {
      console.error('Error:', error);
    });
}

/*
  --------------------------------------------------------------------------------------
  Chamada da função para carregamento inicial dos dados
  --------------------------------------------------------------------------------------
*/
getList()


/*
  --------------------------------------------------------------------------------------
  Função para colocar um usuário na lista do servidor via requisição POST
  --------------------------------------------------------------------------------------
*/
const postItem = async (inputUser, inputSexo, inputAge) => {
  const formData = new FormData();
  formData.append('nome', inputUser);
  formData.append('sexo', inputSexo);
  formData.append('idade', inputAge);

  let url = 'http://127.0.0.1:5000/usuario';
  fetch(url, {
    method: 'post',
    body: formData
  })
    .then((response) => response.json())
    .catch((error) => {
      console.error('Error:', error);
    });
}


/*
  --------------------------------------------------------------------------------------
  Função para criar um botão close para cada usuário da lista
  --------------------------------------------------------------------------------------
*/
const insertButton = (parent) => {
  let span = document.createElement("span");
  let txt = document.createTextNode("\u00D7");
  span.className = "close";
  span.appendChild(txt);
  parent.appendChild(span);
}


/*
  --------------------------------------------------------------------------------------
  Função para remover um usuário da lista de acordo com o click no botão close
  --------------------------------------------------------------------------------------
*/
const removeElement = () => {
  let close = document.getElementsByClassName("close");
  // var table = document.getElementById('myTable');
  let i;
  for (i = 0; i < close.length; i++) {
    close[i].onclick = function () {
      let div = this.parentElement.parentElement;
      const nomeItem = div.getElementsByTagName('td')[0].innerHTML
      if (confirm("Você tem certeza?")) {
        div.remove()
        deleteItem(nomeItem)
        alert("Removido!")
      }
    }
  }
}

/*
  --------------------------------------------------------------------------------------
  Função para deletar um usuário da lista do servidor via requisição DELETE
  --------------------------------------------------------------------------------------
*/
const deleteItem = (item) => {
  console.log(item)
  let url = 'http://127.0.0.1:5000/usuario?nome=' + item;
  fetch(url, {
    method: 'delete'
  })
    .then((response) => response.json())
    .catch((error) => {
      console.error('Error:', error);
    });
}

/*
  --------------------------------------------------------------------------------------
  Função para adicionar um novo usuário com nome, sexo e idade 
  --------------------------------------------------------------------------------------
*/
const newItem = () => {
  let inputUser = document.getElementById("newInput").value;
  let inputSexo = document.getElementById("newSexo").value;
  let inputAge = document.getElementById("newAge").value;

  if (inputUser === '') {
    alert("Escreva o nome de um usuário!");
  } else if (isNaN(inputAge)) {
    alert("Idade precisa ser um número!");
  } else {
    insertList(inputUser, inputSexo, inputAge)
    postItem(inputUser, inputSexo, inputAge)
    alert("Item adicionado!")
  }
}

/*
  --------------------------------------------------------------------------------------
  Função para inserir usuários na lista apresentada
  --------------------------------------------------------------------------------------
*/
const insertList = (nameUser, sexo, age) => {
  var item = [nameUser, sexo, age]
  var table = document.getElementById('myTable');
  var row = table.insertRow();

  for (var i = 0; i < item.length; i++) {
    var cel = row.insertCell(i);
    cel.textContent = item[i];
  }
  insertButton(row.insertCell(-1))
  document.getElementById("newInput").value = "";
  document.getElementById("newSexo").value = "";
  document.getElementById("newAge").value = "";

  removeElement()
}