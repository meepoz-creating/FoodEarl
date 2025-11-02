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

// Add to cart counter
const cartCountEl = document.getElementById('cartCount');
let cartCount = 0;
const updateCart = () => { if (cartCountEl) cartCountEl.textContent = String(cartCount); };
document.addEventListener('click', (e) => {
	const target = e.target;
	if (target && target.classList && target.classList.contains('add-to-cart')) {
		cartCount += 1;
		updateCart();
	}
});
updateCart();

// Order form handler (POST to backend)
const orderForm = document.getElementById('orderForm');
const orderNote = document.getElementById('orderNote');
if (orderForm) {
	orderForm.addEventListener('submit', (e) => {
		e.preventDefault();
		const formData = new FormData(orderForm);
		const payload = Object.fromEntries(formData.entries());
		fetch('/api/orders', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(payload)
		}).then(async (res) => {
			const data = await res.json().catch(() => ({}));
			if (!res.ok || !data.ok) throw new Error(data.error || 'Order failed');
			if (orderNote) {
				orderNote.textContent = `Thanks! Order #${data.orderId} received.`;
				orderNote.hidden = false;
				orderForm.reset();
			}
		}).catch((err) => {
			alert(err.message || 'Unable to place order.');
		});
	});
}


