
.app {
  width: min(100% - 32px, 1000px);
  margin: 0 auto;
  padding: 50px 0;
}

.header {
  text-align: center;
  margin-bottom: 35px;
}

.header h1 {
  color: #d8b56d;
  font-family: 'Cinzel', serif;
  font-size: clamp(2rem, 5vw, 3.5rem);
  margin-bottom: 12px;
}

.header p {
  color: #b8aa96;
  font-size: 1rem;
}

.search-button {
  display: block;
  margin: 0 auto 35px;
  padding: 14px 30px;
  border: 1px solid #d8b56d;
  border-radius: 6px;
  background: #6e1f2b;
  color: #fff4df;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s;
}

.search-button:hover {
  background: #8c2938;
  transform: translateY(-2px);
}

.search-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.book-list {
  margin-top: 30px;
}

.book-list h2 {
  color: #d8b56d;
  font-family: 'Cinzel', serif;
  margin-bottom: 18px;
}

.book-item {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  padding: 18px 20px;
  margin-bottom: 10px;
  border: 1px solid #51402e;
  border-radius: 6px;
  background: #241e19;
  color: #eee5d5;
  text-align: left;
  cursor: pointer;
  transition: 0.2s;
}

.book-item:hover {
  background: #35271f;
  border-color: #d8b56d;
  transform: translateX(4px);
}

.book-item span:first-child {
  font-weight: 500;
}

.book-item span:last-child {
  color: #d8b56d;
  white-space: nowrap;
}

.book-details {
  display: flex;
  align-items: flex-start;
  gap: 30px;
  position: relative;
  margin-top: 35px;
  padding: 30px;
  border: 1px solid #8d7043;
  border-radius: 10px;
  background: #241e19;
  box-shadow: 0 10px 35px #0005;
}

.book-details img {
  width: 190px;
  max-width: 40%;
  border-radius: 5px;
  box-shadow: 0 5px 15px #0008;
}

.book-details h2 {
  color: #d8b56d;
  font-family: 'Cinzel', serif;
  margin: 25px 0 15px;
}

.book-details p {
  color: #c9bdac;
  line-height: 1.7;
  margin-bottom: 12px;
}

.book-details strong {
  color: #d8b56d;
}

.close-button {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 8px 12px;
  border: 1px solid #725b43;
  border-radius: 5px;
  background: #6e1f2b;
  color: white;
  cursor: pointer;
}

.close-button:hover {
  background: #8c2938;
}

.error-message {
  padding: 20px;
  border: 1px solid #a34444;
  border-radius: 6px;
  background: #351c1c;
  color: #ffcccc;
  text-align: center;
}

.error-message button {
  margin-top: 12px;
  padding: 10px 18px;
  border: none;
  border-radius: 5px;
  background: #8c2938;
  color: white;
  cursor: pointer;
}

@media (max-width: 600px) {
  .app {
    padding: 30px 0;
  }

  .book-details {
    flex-direction: column;
    align-items: center;
    padding: 20px;
  }

  .book-details img {
    width: 170px;
    max-width: 100%;
    margin-top: 35px;
  }

  .book-details h2 {
    margin-top: 10px;
  }

  .close-button {
    font-size: 0.8rem;
  }

  .book-item {
    padding: 15px;
  }
}