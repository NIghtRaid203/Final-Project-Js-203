const animeInfo = document.querySelector('.anime_Info');


let animeList = [];


const showAnimeInfo = async () => {
    const params = new URLSearchParams(window.location.search);

    const animeId = +params.get('id');

    if (!animeId) {
        animeInfo.innerHTML = '<p>Данные для аниме не найдены.</p>';
        return;
    }

    try {
        const responce = await fetch ('https://anilibria.top/api/v1/anime/releases/latest?limit=14');

        if (!responce.ok) {
            throw new Error('Не удалсь загрузить ланные в аниме');
        }

        const data = await responce.json();

        animeList = data;

        const selectedAnime = animeList.find(anime => anime.id === animeId)

        if (!selectedAnime) {
        animeInfo.innerHTML = '<p>Данные для аниме не найдены.</p>';
        return;
    }
    animeInfo.innerHTML = `
            <div class="anime_detail">
                <img src="https://anilibria.top${selectedAnime.poster.src}" alt="poster">
                <h3>${selectedAnime.name.main}</h3>  <!-- Название на русском -->
                <h4>${selectedAnime.name.english}</h4>  <!-- Название на английском -->
                <p><strong>Жанры:</strong> ${selectedAnime.genres.map(g => g.name).join(', ')}</p>  <!-- Список жанров -->
                <p><strong>Описание:</strong> ${selectedAnime.description}</p>  <!-- Описание аниме -->
                <p><strong>Год:</strong> ${selectedAnime.year}</p>  <!-- Год выпуска -->
            </div>
            <div class="anime_buttons">
                <!-- Кнопка для возврата на главную страницу -->
                <button class="back_button" onclick="window.location.href = 'main_page.html';">← Назад на главную</button>

                <!-- Кнопка "в избранное" (функциональность пока не реализована) -->
                <button class="fav_button">⭐ В избранное</button>
            </div>
        `;
    }catch (error) {
        console.error('оШибка при получении аниме:', error);
        animeInfo.innerHTML = '<p>Протзошла ошибка при загрузке данных.</p>'
    }
    
};

document.addEventListener('DOMContentLoaded', showAnimeInfo);
   
   