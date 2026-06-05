import { Link } from 'react-router-dom';
import Button from './Button';
import laceImage from '../assets/lace.jpg';
import notebookImage from '../assets/notebook.jpg';
import pinImage from '../assets/pin.jpg';
import tshirtImage from '../assets/t-shirt.jpg';
import tumblerImage from '../assets/tumbler.jpg';

const articleImages = [
    tumblerImage,
    tshirtImage,
    pinImage,
    laceImage,
    notebookImage,
]; 

const ArticleList = ({ articles }) => {
    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {articles.map((article, index) => (
                <article key={article.name} className="rounded-3xl border-2 border-zinc-900 bg-white p-5 hover:shadow-lg transition">
                    <div className="flex aspect-4/3 items-center justify-center rounded-[1.25rem] bg-zinc-200 mb-4">
                        <img
                            src={articleImages[index]}
                            alt={`Article ${String(index + 1).padStart(2, '0')}`}
                            className="feature-card-image"
                        />
                    </div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                        Article {String(index + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-zinc-900 leading-tight">{article.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-zinc-600">
                        {article.content[0].substring(0, 120)}...
                    </p>
                    <Link to={`/articles/${article.name}`}>
                        <Button className="mt-4">Read More here</Button>
                    </Link>
                </article>
            ))}
        </div>
    );
};

export default ArticleList;
