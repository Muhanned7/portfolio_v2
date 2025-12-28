exports.getHome = (req, res) => {
    res.render('index', {
        title: 'Home Page',
        message: 'Welcome to my site'
    });
};

exports.getAbout = (req, res) => {
    res.render('about', {
        title: 'About Me'
    });
};

exports.getContact = (req, res) => {
    res.render('contact', {
        title: 'Contact'
    });
};

