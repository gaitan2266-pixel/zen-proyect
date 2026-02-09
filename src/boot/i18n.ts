import { boot } from 'quasar/wrappers';
import { createI18n } from 'vue-i18n';
import messages from 'src/i18n/messages';

export default boot(({ app }) => {
    const i18n = createI18n({
        locale: 'en',
        fallbackLocale: 'en',
        messages,
        legacy: false // Importante para usar con Composition API
    });

    // Establecer la instancia de i18n en la app
    app.use(i18n);
});
