const gulp = require('gulp');
const nunjucksRender = require('gulp-nunjucks-render');
const del = require('del');

// Clean dist folder
gulp.task('clean', () => del(['dist']));

// Compile Nunjucks templates to HTML
gulp.task('nunjucks', () =>
  gulp.src('src/pages/**/*.njk')
    .pipe(nunjucksRender({ path: ['src/templates'] }))
    .pipe(gulp.dest('dist'))
);

// Copy assets (e.g., CSS, images)
gulp.task('copy-assets', () =>
  gulp.src('src/assets/**/*').pipe(gulp.dest('dist/assets'))
);

// Watch for changes
gulp.task('watch', () => {
  gulp.watch('src/**/*', gulp.series('build'));
});

// Build all
gulp.task('build', gulp.series('clean', 'nunjucks', 'copy-assets'));

// Default task
gulp.task('default', gulp.series('build', 'watch'));
