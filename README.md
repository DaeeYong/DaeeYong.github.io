# DaeYong Kim의 GitHub Pages

Jekyll로 만든 [학술 CV](https://daeeyong.github.io/)입니다. 이 저장소에 작성한 글은 홈페이지 하단의 **Posts** 목록에 표시됩니다. 프로필의 **Blog** 버튼은 별도로 설정한 외부 블로그로 연결됩니다.

## 블로그 글 작성하기

1. 저장소 최상위에 `_posts/` 폴더를 만듭니다. 새 글의 파일명은 `YYYY-MM-DD-제목.md` 형식으로 정합니다. 예를 들어 `_posts/2026-12-09-conference-notes.md`의 내용은 다음과 같습니다.

   ```markdown
   ---
   layout: post
   title: "학회 참석 기록"
   ---

   이번 학회에서 인상 깊었던 발표를 정리했습니다.

   ## 발표 메모

   여기에 내용을 작성합니다.
   ```

2. 맨 위의 `---` 사이에는 글 설정을, 그 아래에는 Markdown 본문을 작성합니다. 글 날짜는 기본적으로 파일명에서 가져옵니다. 미래 날짜의 글을 미리 보려면 아래 서버 실행 명령에 `--future`를 추가합니다.
3. 사진을 넣으려면 예를 들어 `assets/images/posts/conference-notes/hall.jpg`에 파일을 저장하고 본문에서 다음과 같이 참조합니다.

   ```markdown
   ![학회 발표장 전경]({{ '/assets/images/posts/conference-notes/hall.jpg' | relative_url }})
   ```

## 로컬에서 실행하고 디버깅하기

저장소 최상위에서 실행합니다. 이 프로젝트에서 확인한 환경은 Ruby 3.0.6과 Bundler 2.5.23입니다. Ruby를 rbenv로 관리한다면 해당 버전을 선택한 뒤 진행합니다.

```sh
gem install bundler -v 2.5.23
bundle install
bundle exec jekyll serve --livereload
```

브라우저에서 [로컬 홈페이지](http://127.0.0.1:4000/)를 열고 **Posts**에서 작성한 글을 선택합니다. Markdown이나 CSS를 저장하면 Jekyll이 다시 빌드하고 브라우저가 새로고침됩니다. 학회 사진은 [로컬 Events 페이지](http://127.0.0.1:4000/events/)에서 확인할 수 있습니다.

- `_config.yml`을 수정하면 서버를 `Ctrl+C`로 종료한 뒤 다시 실행합니다.
- 4000번 포트를 이미 사용 중이면 `bundle exec jekyll serve --livereload --port 4001`로 실행하고 브라우저 주소의 포트도 4001로 바꿉니다.
- 빌드 오류를 자세히 보려면 `bundle exec jekyll build --trace`를 실행합니다. 생성된 HTML은 `_site/`에서 확인할 수 있습니다.

## GitHub에 게시하기

로컬에서 글과 이미지를 확인한 뒤 원본 파일을 커밋하고 푸시합니다. 아래 경로는 위 예시에 해당하며, 사진을 사용한 경우 해당 파일도 `git add`에 포함합니다.

```sh
git add _posts/2026-12-09-conference-notes.md
git commit -m "Add conference notes"
git push origin main
```

푸시 후 [GitHub Actions](https://github.com/DaeeYong/DaeeYong.github.io/actions)에서 해당 커밋의 Pages 배포 결과를 확인합니다.
