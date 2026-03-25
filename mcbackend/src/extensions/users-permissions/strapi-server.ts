export default (plugin: any) => {
  const originalRegister = plugin.controllers.auth.register;

  plugin.controllers.auth.register = async (ctx: any) => {
    const {
      name,
      farmName,
      farmLoc,
      produceFocus,
    } = ctx.request.body;

    const original = ctx.request.body;
    ctx.request.body = {
      username: original.username,
      email: original.email,
      password: original.password,
      
    };

    await originalRegister.call(plugin.controllers.auth, ctx);

    if (ctx.body?.jwt) {
      const userId = ctx.body.user.id;

      await strapi.db.query('plugin::users-permissions.user').update({
        where: { id: userId },
        data: {
          name: name || null,
          farmName: farmName || null,
          farmLoc: farmLoc || null,
          produceFocus: produceFocus || null,
        },
      });

      ctx.body.user = {
        ...ctx.body.user,
        name,
        farmName: farmName || null,
        farmLoc: farmLoc || null,
        produceFocus: produceFocus || null,
      };
    }
  };

  return plugin;
};