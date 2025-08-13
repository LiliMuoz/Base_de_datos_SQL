const API_URL = "http://localhost:3000/costumers";
const tablaCustomers = document.getElementById("tablaCustomers");
const customerForm = document.getElementById("customerForm");

// load costumer
async function cargarCustomers() {
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        
        tablaCustomers.innerHTML = "";
        data.forEach(customer => {
            tablaCustomers.innerHTML += `
                <tr>
                    <td>${customer.id_costumer}</td>
                    <td>${customer.name_costumer}</td>
                    <td>${customer.dni}</td>
                    <td>${customer.adress || 'N/A'}</td>
                    <td>${customer.phone}</td>
                    <td>${customer.email}</td>
                    <td>${new Date(customer.created_at).toLocaleDateString()}</td>
                    <td>
                        <button class="btn btn-warning btn-sm" onclick="editarCustomer(${customer.id_costumer})">Editar</button>
                        <button class="btn btn-danger btn-sm" onclick="eliminarCustomer(${customer.id_costumer})">Eliminar</button>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        console.error("Error al cargar customers:", error);
        tablaCustomers.innerHTML = '<tr><td colspan="8" class="text-center text-danger">Error al cargar los datos</td></tr>';
    }
}

// UPDATE / Create customer
customerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const customer = {
        name_costumer: document.getElementById("name_costumer").value,
        dni: document.getElementById("dni").value,
        adress: document.getElementById("adress").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value
    };

    const id_costumer = document.getElementById("id_costumer").value;

    try {
        if (id_costumer) {
            // UPDATE
            await fetch(`${API_URL}/${id_costumer}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(customer)
            });
        } else {
            // CREATE
            await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(customer)
            });
        }

        customerForm.reset();
        document.getElementById("id_costumer").value = "";
        cargarCustomers();
    } catch (error) {
        console.error("Error al guardar customer:", error);
        alert("Error al guardar el customer");
    }
});

// Edit customer
window.editarCustomer = async (id) => {
    try {
        const res = await fetch(`${API_URL}/${id}`);
        const customer = await res.json();

        document.getElementById("id_costumer").value = customer.id_costumer;
        document.getElementById("name_costumer").value = customer.name_costumer;
        document.getElementById("dni").value = customer.dni;
        document.getElementById("adress").value = customer.adress || '';
        document.getElementById("phone").value = customer.phone;
        document.getElementById("email").value = customer.email;
    } catch (error) {
        console.error("Error al cargar customer para editar:", error);
        alert("Error al cargar el customer para editar");
    }
};

// Delete customer
window.eliminarCustomer = async (id) => {
    if (confirm("¿Seguro que quieres eliminar este customer?")) {
        try {
            await fetch(`${API_URL}/${id}`, { method: "DELETE" });
            cargarCustomers();
        } catch (error) {
            console.error("Error al eliminar customer:", error);
            alert("Error al eliminar el customer");
        }
    }
};

// star
cargarCustomers();