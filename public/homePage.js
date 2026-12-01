'use strict';

/* Выход из личного кабинета */
const logoutButton = new LogoutButton();

logoutButton.action = () => {
  ApiConnector.logout((response) => {
    if (response.success) {
      location.reload();
    }
  });
};

/* Получение информации о пользователе */
const getInformation = () => {
  ApiConnector.current((response) => {
    if (response.success) {
      ProfileWidget.showProfile(response.data);
    }
  });
};

getInformation();

/* Получение текущих курсов валюты */
const ratesBoard = new RatesBoard();

const currencyLoading = () => {
  ApiConnector.getStocks((response) => {
    if (response.success) {
      ratesBoard.clearTable();
      ratesBoard.fillTable(response.data);
    }
  });
};

currencyLoading();
setInterval(currencyLoading, 60000);

/* Операции с деньгами */
const moneyManager = new MoneyManager();

moneyManager.addMoneyCallback = (data) => {
  ApiConnector.addMoney(data, (response) => {
    if (response.success) {
      ProfileWidget.showProfile(response.data);
      moneyManager.setMessage(true, 'Пополнение баланса выполнено успешно!');
    } else {
      moneyManager.setMessage(false, response.error);
    }
  });
};

moneyManager.conversionMoneyCallback = (data) => {
  ApiConnector.convertMoney(data, (response) => {
    if (response.success) {
      ProfileWidget.showProfile(response.data);
      moneyManager.setMessage(true, 'Конвертация валюты выполнена успешно!');
    } else {
      moneyManager.setMessage(false, response.error);
    }
  });
};

moneyManager.sendMoneyCallback = (data) => {
  ApiConnector.transferMoney(data, (response) => {
    if (response.success) {
      ProfileWidget.showProfile(response.data);
      moneyManager.setMessage(true, 'Перевод валюты выполнен успешно!');
    } else {
      moneyManager.setMessage(false, response.error);
    }
  });
};

/* Работа с избранным */
const favoritesWidget = new FavoritesWidget();

const getFavorites = (data) => {
  favoritesWidget.clearTable();
  favoritesWidget.fillTable(data);
  moneyManager.updateUsersList(data);
};

ApiConnector.getFavorites((response) => {
  if (response.success) {
    getFavorites(response.data);
  }
});

favoritesWidget.addUserCallback = (data) => {
  ApiConnector.addUserToFavorites(data, (response) => {
    if (response.success) {
      getFavorites(response.data);
      favoritesWidget.setMessage(true, 'Пользователь успешно добавлен в избранное!');
    } else {
      favoritesWidget.setMessage(false, response.error);
    }
  });
};

favoritesWidget.removeUserCallback = (data) => {
  ApiConnector.removeUserFromFavorites(data, (response) => {
    if (response.success) {
      getFavorites(response.data);
      favoritesWidget.setMessage(true, 'Пользователь успешно удалён из избранного!');
    } else {
      favoritesWidget.setMessage(false, response.error);
    }
  });
};
