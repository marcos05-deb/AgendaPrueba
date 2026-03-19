// Agenda Virtual - Aplicación de Contactos
// Base de datos en JSON (simulada con localStorage como respaldo)

class AgendaApp {
    constructor() {
        this.contacts = [];
        this.currentId = 1;
        this.DB_KEY = 'agenda_virtual_contacts';
        this.JSON_FILE = 'data/contacts.json';
        
        this.init();
    }
    
    async init() {
        // Cargar contactos al iniciar
        await this.loadContacts();
        this.setupEventListeners();
        this.updateStats();
        this.setCurrentYear();
        
        // Mostrar mensaje de bienvenida
        this.showNotification('Agenda Virtual cargada correctamente', 'success');
    }
    
    // ========== MANEJO DE DATOS ==========
    
    async loadContacts() {
        try {
            // Intentar cargar desde localStorage primero (más rápido)
            const localData = localStorage.getItem(this.DB_KEY);
            
            if (localData) {
                this.contacts = JSON.parse(localData);
                if (this.contacts.length > 0) {
                    this.currentId = Math.max(...this.contacts.map(c => c.id)) + 1;
                    this.renderContacts();
                    return;
                }
            }
            
            // Si no hay datos en localStorage, intentar cargar desde JSON
            await this.loadFromJSON();
            
        } catch (error) {
            console.error('Error cargando contactos:', error);
            // Datos de ejemplo si no hay nada
            this.createSampleContacts();
        }
    }
    
    async loadFromJSON() {
        try {
            // En un entorno real, aquí haríamos fetch al archivo JSON
            // Por ahora simulamos con datos de ejemplo
            this.createSampleContacts();
            this.saveToLocalStorage();
        } catch (error) {
            console.error('Error cargando desde JSON:', error);
            this.createSampleContacts();
        }
    }
    
    async saveContacts() {
        // Guardar en localStorage (siempre)
        this.saveToLocalStorage();
        
        // En un entorno real con backend, aquí enviaríamos los datos al servidor
        // await this.saveToServer();
    }
    
    saveToLocalStorage() {
        localStorage.setItem(this.DB_KEY, JSON.stringify(this.contacts));
    }
    
    createSampleContacts() {
        this.contacts = [
            {
                id: 1,
                name: "Ana García López",
                phone: "+34 611 223 344",
                email: "ana.garcia@email.com",
                notes: "Compañera de trabajo. Reunión los martes.",
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: 2,
                name: "Carlos Martínez Ruiz",
                phone: "+34 622 334 455",
                email: "carlos.martinez@empresa.com",
                notes: "Jefe de proyecto. Contactar por email preferiblemente.",
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: 3,
                name: "María Fernández Sol",
                phone: "+34 633 445 566",
                email: "maria.fdez@hotmail.com",
                notes: "Amiga de la universidad. Cumpleaños: 15 de Julio.",
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            }
        ];
        this.currentId = 4;
        this.renderContacts();
    }
    
    // ========== OPERACIONES CRUD ==========
    
    addContact(contactData) {
        const newContact = {
            id: this.currentId++,
            name: contactData.name.trim(),
            phone: contactData.phone.trim(),
            email: contactData.email ? contactData.email.trim() : '',
            notes: contactData.notes ? contactData.notes.trim() : '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        this.contacts.unshift(newContact); // Agregar al inicio
        this.saveContacts();
        this.renderContacts();
        this.showNotification('Contacto agregado correctamente', 'success');
        
        return newContact;
    }
    
    updateContact(id, updatedData) {
        const index = this.contacts.findIndex(contact => contact.id === id);
        
        if (index !== -1) {
            this.contacts[index] = {
                ...this.contacts[index],
                ...updatedData,
                updatedAt: new Date().toISOString()
            };
            
            this.saveContacts();
            this.renderContacts();
            this.showNotification('Contacto actualizado correctamente', 'success');
            return true;
        }
        
        return false;
    }
    
    deleteContact(id) {
        if (confirm('¿Estás seguro de que quieres eliminar este contacto?')) {
            const index = this.contacts.findIndex(contact => contact.id === id);
            
            if (index !== -1) {
                const deletedName = this.contacts[index].name;
                this.contacts.splice(index, 1);
                this.saveContacts();
                this.renderContacts();
                this.showNotification(`Contacto "${deletedName}" eliminado`, 'warning');
                return true;
            }
        }
        return false;
    }
    
    getContact(id) {
        return this.contacts.find(contact => contact.id === id);
    }
    
    searchContacts(query) {
        if (!query.trim()) {
            return this.contacts;
        }
        
        const searchTerm = query.toLowerCase();
        return this.contacts.filter(contact => 
            contact.name.toLowerCase().includes(searchTerm) ||
            contact.phone.toLowerCase().includes(searchTerm) ||
            contact.email.toLowerCase().includes(searchTerm) ||
            contact.notes.toLowerCase().includes(searchTerm)
        );
    }
    
    // ========== INTERFAZ DE USUARIO ==========
    
    renderContacts(filteredContacts = null) {
        const contactsToShow = filteredContacts || this.contacts;
        const container = document.getElementById('contactsContainer');
        
        if (contactsToShow.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-address-book fa-3x"></i>
                    <h3>No se encontraron contactos</h3>
                    <p>${filteredContacts ? 'Intenta con otros términos de búsqueda' : 'Agrega tu primer contacto usando el formulario'}</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = contactsToShow.map(contact => `
            <div class="contact-card" data-id="${contact.id}">
                <div class="contact-header">
                    <h3 class="contact-name">${this.escapeHtml(contact.name)}</h3>
                    <div class="contact-actions">
                        <button class="btn btn-edit edit-contact" data-id="${contact.id}">
                            <i class="fas fa-edit"></i> Editar
                        </button>
                        <button class="btn btn-danger delete-contact" data-id="${contact.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="contact-info">
                    <div class="contact-item">
                        <i class="fas fa-phone"></i>
                        <span>${this.escapeHtml(contact.phone)}</span>
                    </div>
                    ${contact.email ? `
                    <div class="contact-item">
                        <i class="fas fa-envelope"></i>
                        <span>${this.escapeHtml(contact.email)}</span>
                    </div>
                    ` : ''}
                    ${contact.notes ? `
                    <div class="contact-notes">
                        <strong><i class="fas fa-sticky-note"></i> Notas:</strong>
                        <p>${this.escapeHtml(contact.notes)}</p>
                    </div>
                    ` : ''}
                    <div class="contact-meta">
                        <small><i class="fas fa-calendar"></i> Actualizado: ${this.formatDate(contact.updatedAt)}</small>
                    </div>
                </div>
            </div>
        `).join('');
        
        this.updateStats(contactsToShow.length);
    }
    
    setupEventListeners() {
        // Formulario para agregar contacto
        const contactForm = document.getElementById('contactForm');
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmit();
        });
        
        // Botón limpiar formulario
        document.getElementById('clearForm').addEventListener('click', () => {
            contactForm.reset();
        });
        
        // Búsqueda
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', (e) => {
            const results = this.searchContacts(e.target.value);
            this.renderContacts(results);
        });
        
        // Delegación de eventos para botones de contactos
        document.getElementById('contactsContainer').addEventListener('click', (e) => {
            const target = e.target;
            const contactCard = target.closest('.contact-card');
            
            if (!contactCard) return;
            
            const id = parseInt(contactCard.dataset.id);
            
            // Botón eliminar
            if (target.classList.contains('delete-contact') || target.closest('.delete-contact')) {
                this.deleteContact(id);
            }
            
            // Botón editar
            if (target.classList.contains('edit-contact') || target.closest('.edit-contact')) {
                this.openEditModal(id);
            }
        });
        
        // Modal de edición
        const modal = document.getElementById('editModal');
        const closeModalButtons = document.querySelectorAll('.close-modal');
        
        closeModalButtons.forEach(button => {
            button.addEventListener('click', () => {
                modal.style.display = 'none';
            });
        });
        
        // Cerrar modal al hacer clic fuera
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
        
        // Formulario de edición
        document.getElementById('editForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleEditSubmit();
        });
    }
    
    handleFormSubmit() {
        const nameInput = document.getElementById('name');
        const phoneInput = document.getElementById('phone');
        const emailInput = document.getElementById('email');
        const notesInput = document.getElementById('notes');
        
        // Validación básica
        if (!nameInput.value.trim() || !phoneInput.value.trim()) {
            this.showNotification('Nombre y teléfono son obligatorios', 'error');
            return;
        }
        
        const contactData = {
            name: nameInput.value,
            phone: phoneInput.value,
            email: emailInput.value,
            notes: notesInput.value
        };
        
        this.addContact(contactData);
        
        // Limpiar formulario
        document.getElementById('contactForm').reset();
        nameInput.focus();
    }
    
    openEditModal(id) {
        const contact = this.getContact(id);
        if (!contact) return;
        
        document.getElementById('editId').value = contact.id;
        document.getElementById('editName').value = contact.name;
        document.getElementById('editPhone').value = contact.phone;
        document.getElementById('editEmail').value = contact.email;
        document.getElementById('editNotes').value = contact.notes;
        
        document.getElementById('editModal').style.display = 'flex';
        document.getElementById('editName').focus();
    }
    
    handleEditSubmit() {
        const id = parseInt(document.getElementById('editId').value);
        const name = document.getElementById('editName').value;
        const phone = document.getElementById('editPhone').value;
        
        if (!name.trim() || !phone.trim()) {
            this.showNotification('Nombre y teléfono son obligatorios', 'error');
            return;
        }
        
        const updatedData = {
            name: name.trim(),
            phone: phone.trim(),
            email: document.getElementById('editEmail').value.trim(),
            notes: document.getElementById('editNotes').value.trim()
        };
        
        if (this.updateContact(id, updatedData)) {
            document.getElementById('editModal').style.display = 'none';
        }
    }
    
    // ========== UTILIDADES ==========
    
    updateStats(filteredCount = null) {
        const totalElement = document.getElementById('totalContacts');
        const filteredElement = document.getElementById('filteredContacts');
        
        totalElement.textContent = `Total: ${this.contacts.length} contacto${this.contacts.length !== 1 ? 's' : ''}`;
        
        if (filteredCount !== null && filteredCount !== this.contacts.length) {
            filteredElement.textContent = `Mostrando: ${filteredCount}`;
            filteredElement.style.color = 'var(--accent-color)';
        } else {
            filteredElement.textContent = `Mostrando: ${this.contacts.length}`;
            filteredElement.style.color = '';
        }
    }
    
    showNotification(message, type = 'info') {
        // Crear notificación temporal
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        // Estilos para la notificación
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? 'var(--success-color)' : type === 'error' ? 'var(--danger-color)' : 'var(--primary-color)'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            display: flex;
            align-items: center;
            gap: 10px;
            box-shadow: var(--shadow);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;
        
        // Animación
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(notification);
        
        // Remover después de 3 segundos
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
                if (style.parentNode) {
                    style.parentNode.removeChild(style);
                }
            }, 300);
        }, 3000);
    }
    
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    setCurrentYear() {
        document.getElementById('currentYear').textContent = new Date().getFullYear();
    }
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.agendaApp = new AgendaApp();
});