self.addEventListener('push', event => {
  event.waitUntil(self.registration.showNotification('Everyday tasks', {
    body: 'You have a task to do. Open Medvale to view it.',
    tag: 'mv-task', renotify: true, silent: false,
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow('/#everyday-tasks'));
});
