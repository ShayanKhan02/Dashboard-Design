document.addEventListener('DOMContentLoaded', () => {

    // Global Toast Container setup
    const createToastContainer = () => {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            container.className = 'toast-container position-fixed bottom-0 end-0 p-3';
            container.style.zIndex = '1100';
            document.body.appendChild(container);
        }
        return container;
    };

    window.showToast = (message, type = 'success') => {
        const container = createToastContainer();
        const toastId = 'toast-' + Date.now() + Math.floor(Math.random() * 100);
        const bgClass = type === 'success' ? 'bg-success text-white' : 'bg-danger text-white';
        const iconClass = type === 'success' ? 'bi-check-circle' : 'bi-exclamation-circle';
        
        const html = `
            <div id="${toastId}" class="toast align-items-center ${bgClass} border-0" role="alert" aria-live="assertive" aria-atomic="true">
                <div class="d-flex">
                    <div class="toast-body d-flex align-items-center gap-2" style="font-weight: 500;">
                        <i class="bi ${iconClass} fs-5"></i>
                        ${message}
                    </div>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
        const toastEl = document.getElementById(toastId);
        const bsToast = new bootstrap.Toast(toastEl, { delay: 3000 });
        bsToast.show();
        toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());
    };

    // Generic Filters / dropdowns clicking
    document.querySelectorAll('.filter-btn, .dropdown-item, .nav-header-btn').forEach(btn => {
        if (!btn.href || btn.href.endsWith('#') || btn.href.includes(window.location.pathname) || btn.tagName === 'BUTTON') {
             if (btn.tagName === 'BUTTON' && !btn.classList.contains('nav-header-btn') && !btn.hasAttribute('data-bs-toggle') && !btn.classList.contains('btn-close')) {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    if(btn.classList.contains('filter-btn') || btn.classList.contains('dropdown-item')) {
                        window.showToast('Filter updated');
                    }
                });
             }
        }
    });

    // FAB Button Interaction
    const fabBtns = document.querySelectorAll('.fab-btn');
    fabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            window.showToast('Action menu triggered');
        });
    });

    // ----------------------------------------------------
    // INDEX PAGE LOGIC
    // ----------------------------------------------------
    const dotsContainer = document.getElementById('dots-container');
    if (dotsContainer) {
        const types = ['green', 'white', 'orange', 'dark'];
        for (let i = 0; i < 4; i++) {
            const row = document.createElement('div');
            row.className = 'dot-row w-100 d-flex justify-content-between';
            for (let j = 0; j < 10; j++) {
                const randomType = types[Math.floor(Math.random() * types.length)];
                row.innerHTML += `<span class="dot ${randomType}"></span>`;
            }
            dotsContainer.appendChild(row);
        }

        // Animate the bars
        setTimeout(() => {
            document.querySelectorAll('.bar').forEach(b => {
                const targetHeight = b.getAttribute('data-height');
                if (targetHeight) {
                    b.style.height = targetHeight + '%';
                }
            });
        }, 100);
    }

    const barsData = [
        { h1: 35, c1: 'warning', t1: 52, b1: 81 },
        { h1: 60, c1: 'success', t1: 96, b1: 25 },
        { h1: 40, c1: 'success', t1: 48, b1: 51 },
        { h1: 55, c1: 'success', t1: 80, b1: 49 },
        { h1: 70, c1: 'success', t1: 34, b1: 67 },
        { h1: 25, c1: 'warning', t1: 92, b1: 28 },
        { h1: 40, c1: 'success', t1: 58, b1: 20 },
        { h1: 55, c1: 'success', t1: 84, b1: 39 },
        { h1: 35, c1: 'warning', t1: 36, b1: 72 }
    ];

    const barsContainer = document.getElementById('bars-container');
    if (barsContainer) {
        barsData.forEach((data) => {
            const isWarning = data.c1 === 'warning';
            const html = `
                <div class="bar-col d-flex flex-column align-items-center h-100 justify-content-center" style="cursor: pointer;" title="Details">
                    <div class="data-badge ${isWarning ? 'w-bg' : 'g-bg'} rounded-circle mb-1">${data.t1}</div>
                    <div class="bar bg-${data.c1} glow-${isWarning ? 'orange' : 'green'} rounded-pill" style="height: 0%" data-height="${data.h1}"></div>
                    <div class="data-badge o-bg rounded-circle mt-1">${data.b1}</div>
                </div>
            `;
            barsContainer.innerHTML += html;
        });

        barsContainer.addEventListener('click', (e) => {
            if (e.target.closest('.bar-col')) {
                window.showToast('Bar segment clicked');
            }
        });
    }

    const timelineData = [
        { date: '30.09', left: 5, width: 40, c: 'success-light', val: 16, i: 'bi-layers-fill', bg: 'primary' },
        { date: '29.09', left: 50, width: 45, c: 'warning', val: 29, i: 'bi-x-lg', bg: 'dark' },
        { date: '28.09', left: 15, width: 45, c: 'white', val: 15, avatars: ['J','A','M'], txt: 'text-muted' },
        { date: '27.09', left: 20, width: 45, c: 'success-light', val: 21, i: 'bi-dribbble', bg: 'danger' },
        { date: '26.09', left: 5, width: 35, c: 'white', val: 10, i: 'bi-discord', bg: 'primary', txt: 'text-muted' },
        { date: '25.09', left: 20, width: 30, c: 'warning', val: 15, i: 'bi-facebook', bg: 'primary' },
        { date: '24.09', left: 45, width: 45, c: 'success-light', val: 19, avatars: ['L','K','R','S'] }
    ];

    const timelineContainer = document.getElementById('timeline-rows');
    if (timelineContainer) {
        timelineData.forEach(row => {
            let inner = '';
            if (row.avatars) {
                const avs = row.avatars.map((a, idx) => `<img src="https://ui-avatars.com/api/?name=${a}&background=random" class="rounded-circle timeline-avatar z-${3-idx} border border-2 border-${row.c === 'white' ? 'white' : 'dark'}" style="margin-left: ${idx > 0 ? '-10px' : '0'}">`).join('');
                inner = `<div class="avatars-group d-flex ms-1">${avs}</div><span class="ms-auto me-3 fw-bold small ${row.txt || ''}">${row.val}</span>`;
            } else {
                inner = `<div class="avatar-circle bg-${row.bg} text-white d-flex align-items-center justify-content-center rounded-circle ms-1"><i class="bi ${row.i} small"></i></div><span class="ms-auto me-3 fw-bold small ${row.txt || ''}">${row.val}</span>`;
            }
            const glow = row.c.includes('success') ? 'glow-green' : (row.c === 'warning' ? 'glow-orange' : '');
            const html = `
                <div class="timeline-row d-flex align-items-center w-100">
                    <div class="date-label text-white small fw-bold" style="width: 70px">${row.date}</div>
                    <div class="progress-bar-container flex-grow-1 position-relative" style="height: 32px">
                        <div class="p-bar bg-${row.c} text-dark rounded-pill d-flex align-items-center px-1 ${glow} position-absolute" style="left: ${row.left}%; width: ${row.width}%; height: 100%;" onclick="window.showToast('Opened project details')">
                            ${inner}
                        </div>
                    </div>
                </div>
            `;
            timelineContainer.innerHTML += html;
        });
    }

    // ----------------------------------------------------
    // SUPPORT PAGE LOGIC
    // ----------------------------------------------------
    const ticketList = document.querySelector('.ticket-list');
    if (ticketList) {
        const tickets = ticketList.querySelectorAll('.ticket-item');
        tickets.forEach(ticket => {
            ticket.addEventListener('click', () => {
                tickets.forEach(t => t.classList.remove('active'));
                ticket.classList.add('active');
                window.showToast('Loaded ticket details');
            });
        });

        const chatInput = document.querySelector('.form-control[placeholder="Type your reply here..."]');
        const sendBtn = chatInput ? chatInput.nextElementSibling : null;
        const chatBody = document.querySelector('.p-4.flex-grow-1.overflow-auto[style*="background-image"]');

        if (chatInput && sendBtn && chatBody) {
            const sendMessage = () => {
                const text = chatInput.value.trim();
                if (text) {
                    const html = `
                        <div class="d-flex flex-row-reverse gap-3 mt-3">
                            <img src="https://ui-avatars.com/api/?name=Bogdan+Nikitin&background=random" class="rounded-circle timeline-avatar border border-success" style="width: 36px; height: 36px;">
                            <div class="d-flex flex-column gap-1 w-100 align-items-end">
                                <div class="chat-bubble chat-right text-success-light small lh-base text-end" style="color: #bbf7d0;">
                                    ${text}
                                </div>
                                <span class="text-muted me-2" style="font-size: 0.7rem;">Now</span>
                            </div>
                        </div>
                    `;
                    // Remove typing indicator temporarily if present
                    const typingInd = chatBody.lastElementChild;
                    let hasTypingInd = false;
                    if (typingInd && typingInd.innerHTML.includes('animation-delay')) {
                        typingInd.remove();
                        hasTypingInd = true;
                    }
                    
                    chatBody.insertAdjacentHTML('beforeend', html);
                    chatInput.value = '';
                    chatBody.scrollTop = chatBody.scrollHeight;
                    
                    if (hasTypingInd) {
                        chatBody.appendChild(typingInd);
                    }
                }
            };

            sendBtn.addEventListener('click', sendMessage);
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') sendMessage();
            });
            
            const resolveBtn = document.querySelector('.btn-outline-success');
            if (resolveBtn) {
                resolveBtn.addEventListener('click', () => {
                    window.showToast('Ticket marked as resolved', 'success');
                });
            }
        }
    }

    // ----------------------------------------------------
    // PRODUCTS PAGE LOGIC
    // ----------------------------------------------------
    const productSearch = document.querySelector('.input-group input[placeholder="Search products..."]');
    if (productSearch) {
        const productCards = document.querySelectorAll('.product-card:not(.d-flex.flex-column.align-items-center)');
        productSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            productCards.forEach(card => {
                const parent = card.parentElement;
                const text = card.querySelector('h5').textContent.toLowerCase();
                if (text.includes(query)) {
                    parent.style.display = 'block';
                } else {
                    parent.style.display = 'none';
                }
            });
        });

        const switches = document.querySelectorAll('.product-card .form-check-input[role="switch"]');
        switches.forEach(sw => {
            // Setup initial state
            const card = sw.closest('.product-card');
            if (!sw.checked && card) card.style.opacity = '0.5';
            
            sw.addEventListener('change', (e) => {
                if (e.target.checked) {
                    if (card) card.style.opacity = '1';
                    window.showToast('Product activated successfully');
                } else {
                    if (card) card.style.opacity = '0.5';
                    window.showToast('Product deactivated', 'error');
                }
            });
        });
        
        const createProdBtn = document.querySelector('.stat-card i.bi-plus-lg');
        if (createProdBtn) {
            createProdBtn.closest('.stat-card').addEventListener('click', () => {
                window.showToast('Opening product creation wizard...');
            });
        }
    }

    // ----------------------------------------------------
    // SETTINGS PAGE LOGIC
    // ----------------------------------------------------
    const settingsContainer = document.getElementById('settingsTabsContent');
    if (settingsContainer) {
        const saveBtns = settingsContainer.querySelectorAll('.btn-success, .btn-primary');
        saveBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                window.showToast('Your settings have been saved successfully.');
            });
        });
        
        const deleteBtn = settingsContainer.querySelector('.btn-outline-danger');
        if (deleteBtn) {
            deleteBtn.addEventListener('click', () => {
                window.showToast('Warning: Account deletion simulated.', 'error');
            });
        }
    }
    
    // ----------------------------------------------------
    // CALENDAR LOGIC
    // ----------------------------------------------------
    const calendarGrid = document.querySelector('.calendar-grid');
    if (calendarGrid) {
        const cells = calendarGrid.querySelectorAll('.calendar-cell');
        cells.forEach(cell => {
            cell.addEventListener('click', () => {
                cells.forEach(c => c.style.borderColor = 'rgba(255,255,255,0.05)');
                cell.style.borderColor = 'var(--green)';
                window.showToast('Selected date: ' + (cell.querySelector('div').textContent || 'Date'));
            });
        });
        
        const newEventBtn = document.querySelector('.btn-success .bi-calendar-plus');
        if(newEventBtn) {
            newEventBtn.closest('button').addEventListener('click', () => {
                window.showToast('Event scheduling modal opened');
            });
        }
    }

    // ----------------------------------------------------
    // MONITORING PAGE LOGIC
    // ----------------------------------------------------
    const refreshBtn = document.querySelector('.bi-arrow-repeat');
    if (refreshBtn) {
        refreshBtn.closest('button').addEventListener('click', (e) => {
            e.preventDefault();
            window.showToast('Refreshing server metrics...');
            setTimeout(() => {
                window.showToast('Metrics fully synced. All systems operational!', 'success');
            }, 1200);
        });
    }

});
