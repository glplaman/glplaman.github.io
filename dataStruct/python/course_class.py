class Course:
    def __init__(self, title, id, author):
        self.title = title
        self.id = id
        self.author = author
    def get_itle(self):
        return self.title
    def set_title(self, title):
        self.title=title

course = Course("Python", "20261227", "100373")
print(course.title)
course.set_title("Python 2026")
print(course.title)