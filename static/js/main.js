// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
	navToggle.addEventListener('click', () => {
		navLinks.classList.toggle('show');
	});
}

// Active link on scroll
const sections = [...document.querySelectorAll('section[id]')];
const links = [...document.querySelectorAll('.nav__link')];
const setActive = () => {
	const scrollY = window.scrollY + 120;
	for (const s of sections) {
		const top = s.offsetTop;
		const bottom = top + s.offsetHeight;
		if (scrollY >= top && scrollY < bottom) {
			links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${s.id}`));
		}
	}

		// Welcome toast: show on first load and fade away
		function showWelcomeToast(opts = {}) {
			const toast = document.getElementById('welcomeToast');
			if (!toast) return;
			const delay = opts.delay ?? 1200; // ms before starting fade-out
			const visibleFor = opts.visibleFor ?? 2600; // ms fully visible before hiding

			// Show
			requestAnimationFrame(() => toast.classList.add('show'));

			// After delay, hide smoothly
			setTimeout(() => {
				toast.classList.add('hide');
				// Remove from DOM after transition
				toast.addEventListener('transitionend', () => {
					try { toast.remove(); } catch (e) { /* ignore */ }
				}, { once: true });
			}, delay + visibleFor);
		}

		document.addEventListener('DOMContentLoaded', () => {
			// Only show once per session (sessionStorage)
			const key = 'welcome_shown_v1';
			if (!sessionStorage.getItem(key)) {
				showWelcomeToast();
				sessionStorage.setItem(key, '1');
			}
		});
};
window.addEventListener('scroll', setActive);
setActive();

// Theme toggle (persist)
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const storedTheme = localStorage.getItem('theme');
if (storedTheme === 'dark') root.classList.add('dark');
if (themeToggle) {
	themeToggle.addEventListener('click', () => {
		root.classList.toggle('dark');
		localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
	});
}

// Cart functionality with localStorage
const CART_STORAGE_KEY = 'foodhub_cart';
const cartCountEl = document.getElementById('cartCount');
const cartModal = document.getElementById('cartModal');
const cartBtn = document.getElementById('cartBtn');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsList = document.getElementById('cartItemsList');
const cartTotalEl = document.getElementById('cartTotal');
const cartEmptyEl = document.getElementById('cartEmpty');
const clearCartBtn = document.getElementById('clearCartBtn');
const useCartItemsBtn = document.getElementById('useCartItemsBtn');

// Cart operations
function getCart() {
	try {
		const cartJson = localStorage.getItem(CART_STORAGE_KEY);
		return cartJson ? JSON.parse(cartJson) : [];
	} catch {
		return [];
	}
}

function saveCart(cart) {
	localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
	updateCartDisplay();
}

function updateCartDisplay() {
	const cart = getCart();
	const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
	
	if (cartCountEl) {
		cartCountEl.textContent = String(totalItems);
		cartCountEl.style.display = totalItems > 0 ? 'block' : 'none';
	}
	
	// Update cart modal
	if (cartItemsList && cartTotalEl && cartEmptyEl) {
		if (cart.length === 0) {
			cartEmptyEl.style.display = 'block';
			cartItemsList.style.display = 'none';
			cartTotalEl.style.display = 'none';
			if (clearCartBtn) clearCartBtn.style.display = 'none';
			if (useCartItemsBtn) useCartItemsBtn.style.display = 'none';
		} else {
			cartEmptyEl.style.display = 'none';
			cartItemsList.style.display = 'block';
			cartTotalEl.style.display = 'block';
			if (clearCartBtn) clearCartBtn.style.display = 'block';
			if (useCartItemsBtn) useCartItemsBtn.style.display = 'block';
			
			cartItemsList.innerHTML = cart.map((item, index) => {
				const total = (parseFloat(item.price) * item.qty).toFixed(2);
				return `
					<li class="cart-item">
						<div class="cart-item__info">
							<span class="cart-item__name">${item.name}</span>
							<span class="cart-item__price">$${item.price} × ${item.qty} = $${total}</span>
						</div>
						<div class="cart-item__actions">
							<button class="cart-item__btn" onclick="updateCartItemQty(${index}, -1)">-</button>
							<span class="cart-item__qty">${item.qty}</span>
							<button class="cart-item__btn" onclick="updateCartItemQty(${index}, 1)">+</button>
							<button class="cart-item__remove" onclick="removeCartItem(${index})">×</button>
						</div>
					</li>
				`;
			}).join('');
			
			const totalPrice = cart.reduce((sum, item) => sum + (parseFloat(item.price) * item.qty), 0);
			cartTotalEl.textContent = `Total: $${totalPrice.toFixed(2)}`;
		}
	}
}

function addToCart(item, price, name) {
	const cart = getCart();
	const existingItem = cart.find(c => c.item === item);
	
	if (existingItem) {
		existingItem.qty += 1;
	} else {
		cart.push({ item, price, name, qty: 1 });
	}
	
	saveCart(cart);
	
	// Show feedback
	if (cartBtn) {
		cartBtn.style.transform = 'scale(1.1)';
		setTimeout(() => {
			cartBtn.style.transform = '';
		}, 200);
	}
}

function updateCartItemQty(index, change) {
	const cart = getCart();
	if (cart[index]) {
		cart[index].qty += change;
		if (cart[index].qty <= 0) {
			cart.splice(index, 1);
		}
		saveCart(cart);
	}
}

function removeCartItem(index) {
	const cart = getCart();
	cart.splice(index, 1);
	saveCart(cart);
}

function clearCart() {
	if (confirm('Are you sure you want to clear your cart?')) {
		localStorage.removeItem(CART_STORAGE_KEY);
		updateCartDisplay();
		if (cartModal) cartModal.classList.remove('show');
	}
}

function useCartItems() {
	const cart = getCart();
	if (cart.length === 0) return;
	
	// Close cart modal
	if (cartModal) {
		cartModal.classList.remove('show');
		document.body.style.overflow = '';
	}
	
	// Scroll to order form
	const orderSection = document.getElementById('order');
	if (orderSection) {
		orderSection.scrollIntoView({ behavior: 'smooth' });
	}
	
	// If there's only one item in cart, auto-fill the form
	const orderForm = document.getElementById('orderForm');
	if (orderForm && cart.length === 1) {
		const item = cart[0];
		const itemSelect = orderForm.querySelector('select[name="item"]');
		const qtyInput = orderForm.querySelector('input[name="qty"]');
		
		if (itemSelect) {
			itemSelect.value = item.item;
			// Trigger change event to update UI if needed
			itemSelect.dispatchEvent(new Event('change'));
		}
		
		if (qtyInput) {
			qtyInput.value = item.qty;
		}
	} else if (orderForm && cart.length > 1) {
		// If multiple items, show a message suggesting they place multiple orders
		const qtyInput = orderForm.querySelector('input[name="qty"]');
		if (qtyInput) {
			const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
			// Show info about multiple items
			setTimeout(() => {
				alert(`You have ${cart.length} different items in your cart (total quantity: ${totalQty}).\n\nPlease select an item from the dropdown and adjust the quantity as needed.\n\nYou can place multiple orders if you want all items.`);
			}, 500);
		}
	}
}

// Make functions globally available
window.updateCartItemQty = updateCartItemQty;
window.removeCartItem = removeCartItem;
window.clearCart = clearCart;
window.useCartItems = useCartItems;

// Add to cart button handler
document.addEventListener('click', (e) => {
	const target = e.target;
	if (target && target.classList && target.classList.contains('add-to-cart')) {
		const item = target.getAttribute('data-item');
		const price = target.getAttribute('data-price');
		const name = target.getAttribute('data-name');
		
		if (item && price && name) {
			addToCart(item, price, name);
		}
	}
});

// Cart button click handler
if (cartBtn) {
	cartBtn.addEventListener('click', (e) => {
		e.stopPropagation();
		if (cartModal) {
			cartModal.classList.add('show');
			document.body.style.overflow = 'hidden';
		}
	});
}

// Close cart modal
if (cartOverlay) {
	cartOverlay.addEventListener('click', () => {
		if (cartModal) {
			cartModal.classList.remove('show');
			document.body.style.overflow = '';
		}
	});
}

// Close cart on ESC key
document.addEventListener('keydown', (e) => {
	if (e.key === 'Escape' && cartModal && cartModal.classList.contains('show')) {
		cartModal.classList.remove('show');
		document.body.style.overflow = '';
	}
});

// Initialize cart display on page load
updateCartDisplay();

// Order form handler (POST to backend)
const orderForm = document.getElementById('orderForm');
const orderNote = document.getElementById('orderNote');
if (orderForm) {
	orderForm.addEventListener('submit', (e) => {
		e.preventDefault();
		const formData = new FormData(orderForm);
		const payload = Object.fromEntries(formData.entries());
		
		// Show loading state
		const submitBtn = orderForm.querySelector('button[type="submit"]');
		const originalBtnText = submitBtn ? submitBtn.textContent : 'Place Order';
		if (submitBtn) {
			submitBtn.disabled = true;
			submitBtn.textContent = 'Placing Order...';
		}
		
		fetch('/api/orders', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(payload)
		}).then(async (res) => {
			const data = await res.json().catch(() => ({}));
			if (!res.ok || !data.ok) throw new Error(data.error || 'Order failed');
			
			// Clear cart after successful order
			const cart = getCart();
			if (cart.length > 0) {
				const orderItem = payload.item;
				const orderQty = parseInt(payload.qty);
				
				// Remove items from cart if they match the order
				const updatedCart = cart.filter(item => {
					if (item.item === orderItem) {
						item.qty -= orderQty;
						return item.qty > 0;
					}
					return true;
				});
				
				if (updatedCart.length !== cart.length || updatedCart.length === 0) {
					saveCart(updatedCart);
				}
			}
			
			// Redirect to receipt page
			if (data.orderId) {
				window.location.href = `/receipt/${data.orderId}`;
			} else {
				// Fallback to showing message
				if (orderNote) {
					orderNote.textContent = `Thanks! Order #${data.orderId} received.`;
					orderNote.hidden = false;
					orderForm.reset();
				}
				if (submitBtn) {
					submitBtn.disabled = false;
					submitBtn.textContent = originalBtnText;
				}
			}
		}).catch((err) => {
			alert(err.message || 'Unable to place order.');
			if (submitBtn) {
				submitBtn.disabled = false;
				submitBtn.textContent = originalBtnText;
			}
		});
	});
}

// Authentication UI
const loginLink = document.getElementById('loginLink');
const signupLink = document.getElementById('signupLink');
const userMenu = document.getElementById('userMenu');
const usernameDisplay = document.getElementById('usernameDisplay');
const logoutBtn = document.getElementById('logoutBtn');

async function checkAuthStatus() {
	try {
		const response = await fetch('/api/user');
		const data = await response.json();
		
		if (data.ok && data.user) {
			// User is logged in
			if (loginLink) loginLink.style.display = 'none';
			if (signupLink) signupLink.style.display = 'none';
			if (userMenu) userMenu.style.display = 'flex';
			if (usernameDisplay) usernameDisplay.textContent = data.user.username;
		} else {
			// User is not logged in
			if (loginLink) loginLink.style.display = 'inline-block';
			if (signupLink) signupLink.style.display = 'inline-block';
			if (userMenu) userMenu.style.display = 'none';
		}
	} catch (error) {
		// Error checking auth, assume not logged in
		if (loginLink) loginLink.style.display = 'inline-block';
		if (signupLink) signupLink.style.display = 'inline-block';
		if (userMenu) userMenu.style.display = 'none';
	}
}

// Logout handler
if (logoutBtn) {
	logoutBtn.addEventListener('click', async () => {
		try {
			const response = await fetch('/api/logout', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' }
			});
			
			const data = await response.json();
			if (data.ok) {
				window.location.href = '/';
			}
		} catch (error) {
			console.error('Logout error:', error);
		}
	});
}

// Check auth status on page load
checkAuthStatus();


